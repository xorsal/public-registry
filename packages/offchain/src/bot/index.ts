import { createAztecNodeClient } from "@aztec/aztec.js/node";
import { EmbeddedWallet } from "@aztec/wallets/embedded";
import { AztecAddress } from "@aztec/stdlib/aztec-address";
import {
  INITIAL_TEST_SECRET_KEYS,
  INITIAL_TEST_ACCOUNT_SALTS,
} from "@aztec/accounts/testing";
import { PublicRegistryContract } from "../../../contracts/artifacts/PublicRegistry.js";
import { createPoller } from "./poller.js";

const AZTEC_NODE_URL = process.env.AZTEC_NODE_URL || "http://localhost:8080";
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;
const POLL_INTERVAL_MS = Number(process.env.POLL_INTERVAL_MS || "5000");

async function main() {
  if (!CONTRACT_ADDRESS) {
    console.error("CONTRACT_ADDRESS env var is required");
    process.exit(1);
  }

  console.log("Starting PublicRegistry Bot");
  console.log(`   Node URL: ${AZTEC_NODE_URL}`);
  console.log(`   Contract: ${CONTRACT_ADDRESS}`);
  console.log(`   Poll interval: ${POLL_INTERVAL_MS}ms`);
  console.log("");

  // Connect to Aztec node
  const aztecNode = await createAztecNodeClient(AZTEC_NODE_URL, {});

  // Create wallet
  const wallet = await EmbeddedWallet.create(aztecNode, {
    pxeConfig: {
      dataDirectory: "pxe-bot",
      proverEnabled: false,
    },
  });

  // Register first test account
  const accountManager = await wallet.createSchnorrAccount(
    INITIAL_TEST_SECRET_KEYS[0],
    INITIAL_TEST_ACCOUNT_SALTS[0],
  );
  const botAccount = accountManager.address;

  // Connect to deployed contract
  const contractAddress = AztecAddress.fromString(CONTRACT_ADDRESS);
  const registry = await PublicRegistryContract.at(contractAddress, wallet);

  console.log(`Connected to PublicRegistry contract at ${contractAddress}`);
  console.log(`   Bot account: ${botAccount}\n`);

  // Start polling
  const poller = createPoller(async () => {
    const owner = await registry.methods
      .get_owner()
      .simulate({ from: botAccount });
    console.log(`Owner: ${owner}`);
  }, POLL_INTERVAL_MS);

  poller.start();

  // Graceful shutdown
  const shutdown = () => {
    console.log("\nShutting down bot...");
    poller.stop();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main().catch((error) => {
  console.error("Bot failed:", error);
  process.exit(1);
});
