import { EmbeddedWallet } from "@aztec/wallets/embedded";
import { AztecAddress } from "@aztec/stdlib/aztec-address";
import { Fr } from "@aztec/aztec.js/fields";
import { PublicRegistryContract } from "../../contracts/artifacts/PublicRegistry.js";

/**
 * Deploy a PublicRegistry contract using the given wallet.
 */
export async function deployPublicRegistry(
  wallet: EmbeddedWallet,
  owner: AztecAddress,
  salt?: Fr,
): Promise<PublicRegistryContract> {
  const deployerAddress = (await wallet.getAccounts())[0]!.item;

  const { contract } = await PublicRegistryContract.deployWithOpts(
    { wallet },
    owner,
  ).send({ from: deployerAddress });

  return contract;
}
