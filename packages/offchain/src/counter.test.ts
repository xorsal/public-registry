import { PublicRegistryContract } from "../../contracts/artifacts/PublicRegistry.js";
import { describe, it, expect, beforeAll } from "vitest";
import { EmbeddedWallet } from "@aztec/wallets/embedded";
import { createAztecNodeClient } from "@aztec/aztec.js/node";
import { AztecAddress } from "@aztec/stdlib/aztec-address";
import {
  INITIAL_TEST_SECRET_KEYS,
  INITIAL_TEST_ACCOUNT_SALTS,
} from "@aztec/accounts/testing";
import { deployPublicRegistry } from "./utils.js";

describe("PublicRegistry Contract", () => {
  let wallet: EmbeddedWallet;
  let owner: AztecAddress;
  let registry: PublicRegistryContract;

  beforeAll(async () => {
    const aztecNode = await createAztecNodeClient("http://localhost:8080", {});
    wallet = await EmbeddedWallet.create(aztecNode, {
      pxeConfig: {
        dataDirectory: "pxe-test-registry",
        proverEnabled: false,
      },
    });

    // Register first test account as owner
    const accountManager = await wallet.createSchnorrAccount(
      INITIAL_TEST_SECRET_KEYS[0],
      INITIAL_TEST_ACCOUNT_SALTS[0],
    );
    owner = accountManager.address;

    // Deploy PublicRegistry
    registry = await deployPublicRegistry(wallet, owner);
  }, 240_000);

  it("deploys with correct owner", async () => {
    const contractOwner = await registry.methods
      .get_owner()
      .simulate({ from: owner });
    expect(contractOwner).toStrictEqual(owner);
  });
});
