#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, token, Address, BytesN, Env};

#[test]
fn test_full_agreement_lifecycle() {
    let env = Env::default();
    env.mock_all_auths();

    let admin = Address::generate(&env);
    let client_address = Address::generate(&env);
    let worker = Address::generate(&env);

    let token_id = env
        .register_stellar_asset_contract_v2(admin.clone())
        .address();

    let token_admin = token::StellarAssetClient::new(&env, &token_id);
    let token_client = token::Client::new(&env, &token_id);

    token_admin.mint(&client_address, &1_000);

    let contract_id = env.register(Contract, ());
    let contract = ContractClient::new(&env, &contract_id);

    contract.create_agreement(&client_address, &worker, &token_id, &500);

    // First funding should succeed.
    contract.fund_agreement();

    assert_eq!(token_client.balance(&client_address), 500);
    assert_eq!(token_client.balance(&contract_id), 500);

    // Funding a second time must fail.
    assert_eq!(contract.try_fund_agreement(), Err(Ok(Error::AlreadyFunded)));

    // Approval before submission must fail.
    assert_eq!(
        contract.try_approve_and_release(),
        Err(Ok(Error::WorkNotSubmitted))
    );

    let evidence_hash = BytesN::from_array(&env, &[7u8; 32]);
    contract.submit_work(&evidence_hash);

    // The first approval should release payment.
    contract.approve_and_release();

    assert_eq!(token_client.balance(&contract_id), 0);
    assert_eq!(token_client.balance(&worker), 500);

    // A second approval must fail.
    assert_eq!(
        contract.try_approve_and_release(),
        Err(Ok(Error::AlreadyPaid))
    );

    let agreement = contract.get_agreement();

    assert!(agreement.funded);
    assert!(agreement.submitted);
    assert!(agreement.paid);
    assert_eq!(agreement.client, client_address);
    assert_eq!(agreement.worker, worker);
    assert_eq!(agreement.amount, 500);
    assert_eq!(agreement.evidence_hash, Some(evidence_hash));
}
#[test]
#[should_panic]
fn test_funding_requires_client_authorization() {
    let env = Env::default();

    let admin = Address::generate(&env);
    let client_address = Address::generate(&env);
    let worker = Address::generate(&env);

    let token_id = env.register_stellar_asset_contract_v2(admin).address();

    let contract_id = env.register(Contract, ());
    let contract = ContractClient::new(&env, &contract_id);

    // Temporarily allow authorization to create the agreement.
    env.mock_all_auths();

    contract.create_agreement(&client_address, &worker, &token_id, &500);

    // Disable mocked authorization.
    env.set_auths(&[]);

    // This must panic because the client has not authorized funding.
    contract.fund_agreement();
}
#[test]
#[should_panic]
fn test_release_requires_client_authorization() {
    let env = Env::default();

    let admin = Address::generate(&env);
    let client_address = Address::generate(&env);
    let worker = Address::generate(&env);

    let token_id = env.register_stellar_asset_contract_v2(admin).address();

    let contract_id = env.register(Contract, ());
    let contract = ContractClient::new(&env, &contract_id);

    // Set up the agreement with authorization enabled.
    env.mock_all_auths();

    contract.create_agreement(&client_address, &worker, &token_id, &500);

    // Disable mocked authorization.
    env.set_auths(&[]);

    // This must fail because the client has not authorized this call.
    contract.approve_and_release();
}
