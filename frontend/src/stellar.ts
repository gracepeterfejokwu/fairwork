
import {
  Contract,
  rpc,
  TransactionBuilder,
  Networks,
  scValToNative,
} from "@stellar/stellar-sdk";

export const CONTRACT_ID =
  "CB7P64BYGXIZQ2OMO7XKGZACJMBI7JTB2QMJ5MBTUQC3J4OCAOHW5U23";

export const RPC_URL =
  "https://soroban-testnet.stellar.org";

export const NETWORK_PASSPHRASE = Networks.TESTNET;

const server = new rpc.Server(RPC_URL);

export async function getAgreement() {
  const account = await server.getAccount(
    "GATGEMRNKMYPN2BRMUR3EJEDMFFXXY4NT33JDYR4BLBKGFVMEWZR4E73"
  );

  const contract = new Contract(CONTRACT_ID);

  const transaction = new TransactionBuilder(account, {
    fee: "100000",
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(contract.call("get_agreement"))
    .setTimeout(30)
    .build();

  const simulation = await server.simulateTransaction(transaction);

  if (rpc.Api.isSimulationError(simulation)) {
    throw new Error(simulation.error);
  }

  if (!simulation.result) {
    throw new Error("No agreement data returned by the contract.");
  }

  return scValToNative(simulation.result.retval);
}
