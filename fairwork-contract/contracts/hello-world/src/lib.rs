#![no_std]

use soroban_sdk::{
    contract, contracterror, contractimpl, contracttype, token, Address, BytesN, Env,
};

// Storage lifetime settings
const DAY_IN_LEDGERS: u32 = 17_280;
const INSTANCE_TTL_THRESHOLD: u32 = 30 * DAY_IN_LEDGERS;
const INSTANCE_TTL_EXTEND_TO: u32 = 120 * DAY_IN_LEDGERS;

#[contract]
pub struct Contract;

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum Error {
    AgreementAlreadyExists = 1,
    AgreementNotFound = 2,
    InvalidAmount = 3,
    NotFunded = 4,
    AlreadyFunded = 5,
    AlreadySubmitted = 6,
    WorkNotSubmitted = 7,
    AlreadyPaid = 8,
}

#[contracttype]
#[derive(Clone)]
pub struct Agreement {
    pub client: Address,
    pub worker: Address,
    pub token: Address,
    pub amount: i128,
    pub funded: bool,
    pub submitted: bool,
    pub evidence_hash: Option<BytesN<32>>,
    pub paid: bool,
}

#[contracttype]
pub enum DataKey {
    Agreement,
}

#[contractimpl]
impl Contract {
    // Extend the contract instance's storage lifetime.
    fn extend_instance_ttl(env: &Env) {
        env.storage()
            .instance()
            .extend_ttl(INSTANCE_TTL_THRESHOLD, INSTANCE_TTL_EXTEND_TO);
    }

    // Client creates the agreement.
    pub fn create_agreement(
        env: Env,
        client: Address,
        worker: Address,
        token_address: Address,
        amount: i128,
    ) -> Result<(), Error> {
        Self::extend_instance_ttl(&env);

        client.require_auth();

        if env.storage().instance().has(&DataKey::Agreement) {
            return Err(Error::AgreementAlreadyExists);
        }

        if amount <= 0 {
            return Err(Error::InvalidAmount);
        }

        let agreement = Agreement {
            client,
            worker,
            token: token_address,
            amount,
            funded: false,
            submitted: false,
            evidence_hash: None,
            paid: false,
        };

        env.storage()
            .instance()
            .set(&DataKey::Agreement, &agreement);

        Ok(())
    }

    // Client deposits the agreed amount.
    pub fn fund_agreement(env: Env) -> Result<(), Error> {
        Self::extend_instance_ttl(&env);

        let mut agreement = Self::get_agreement(&env)?;

        agreement.client.require_auth();

        if agreement.funded {
            return Err(Error::AlreadyFunded);
        }

        let contract_address = env.current_contract_address();
        let token_client = token::Client::new(&env, &agreement.token);

        token_client.transfer(&agreement.client, &contract_address, &agreement.amount);

        agreement.funded = true;

        env.storage()
            .instance()
            .set(&DataKey::Agreement, &agreement);

        Ok(())
    }

    // Worker submits evidence of completed work.
    pub fn submit_work(env: Env, evidence_hash: BytesN<32>) -> Result<(), Error> {
        Self::extend_instance_ttl(&env);

        let mut agreement = Self::get_agreement(&env)?;

        agreement.worker.require_auth();

        if !agreement.funded {
            return Err(Error::NotFunded);
        }

        if agreement.submitted {
            return Err(Error::AlreadySubmitted);
        }

        agreement.evidence_hash = Some(evidence_hash);
        agreement.submitted = true;

        env.storage()
            .instance()
            .set(&DataKey::Agreement, &agreement);

        Ok(())
    }

    // Client approves the work and releases payment.
    pub fn approve_and_release(env: Env) -> Result<(), Error> {
        Self::extend_instance_ttl(&env);

        let mut agreement = Self::get_agreement(&env)?;

        agreement.client.require_auth();

        if !agreement.funded {
            return Err(Error::NotFunded);
        }

        if !agreement.submitted {
            return Err(Error::WorkNotSubmitted);
        }

        if agreement.paid {
            return Err(Error::AlreadyPaid);
        }

        let contract_address = env.current_contract_address();
        let token_client = token::Client::new(&env, &agreement.token);

        token_client.transfer(&contract_address, &agreement.worker, &agreement.amount);

        agreement.paid = true;

        env.storage()
            .instance()
            .set(&DataKey::Agreement, &agreement);

        Ok(())
    }

    // Anyone can read the agreement.
    pub fn get_agreement(env: &Env) -> Result<Agreement, Error> {
        Self::extend_instance_ttl(env);

        env.storage()
            .instance()
            .get(&DataKey::Agreement)
            .ok_or(Error::AgreementNotFound)
    }
}

mod test;
