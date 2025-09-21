import { ethers } from "ethers";
import { StorageContract } from "./index"; // We import the main class
import { CONFIG } from "./config";

/**
 * This script has been refactored to reuse the connection logic
 * from the StorageContract class, thus eliminating duplicate code.
 * 
 * Run this script with: npm run test-connection
 */
async function testConnection() {
  console.log("🚀 Starting connection and configuration test (refactored version) ...");
  console.log("=".repeat(50));

  let storageInstance: StorageContract;

  try {
    // --- STEP 1: Instantiate the main class ---
    // The StorageContract class handles all connection logic in its constructor.
    console.log("\n[Step 1/5] 🔌 Instantiating StorageContract to connect...");
    storageInstance = new StorageContract();
    const network = await storageInstance.provider.getNetwork();
    console.log(`✅ Successful connection to network: ${network.name} (Chain ID: ${network.chainId})`);
  } catch (error) {
    console.error("❌ ERROR: Could not connect to the RPC provider at", CONFIG.RPC_URL);
    console.error("   Make sure your local blockchain (Anvil or Hardhat) is running.");
    process.exit(1);
  }

  // --- STEP 2: Verifying Network Status ---
  console.log("\n[Step 2/5] 🌐 Verifying network status...");
  try {
    const blockNumber = await storageInstance.provider.getBlockNumber();
    console.log(`✅ Network is active. Current block: ${blockNumber}`);
  } catch (error) {
    console.error("❌ ERROR: Could not get the block number.");
    process.exit(1);
  }

  // --- STEP 3: Verifying the Wallet (Signer) ---
  console.log("\n[Step 3/5] 👛 Verifying the wallet...");
  if (storageInstance.wallet.address) {
    console.log(`✅ Wallet loaded for address: ${storageInstance.wallet.address}`);
  } else {
    console.error("❌ ERROR: The private key in src/config.ts is invalid.");
    process.exit(1);
  }

  // --- STEP 4: Verifying the Balance ---
  console.log("\n[Step 4/5] 💰 Verifying account balance...");
  try {
    const balanceWei = await storageInstance.provider.getBalance(storageInstance.wallet.address);
    const balanceEth = ethers.formatEther(balanceWei);
    console.log(`✅ Account balance: ${balanceEth} ETH`);
  } catch (error) {
    console.error("❌ ERROR: Could not get the account balance.");
    process.exit(1);
  }

  // --- STEP 5: Interacting with the Smart Contract ---
  console.log("\n[Step 5/5] 📄 Interacting with the contract...");
  try {
    const contractAddress = await storageInstance.contract.getAddress();
    console.log(`✅ Contract object ready at address: ${contractAddress}`);

    console.log("   -> Attempting to read the current value with the 'retrieve()' function...");
    // We use the public method of the class, which is the correct way to interact
    const currentValue = await storageInstance.retrieve();
    console.log(`✅ Contract responded. Current stored value: ${currentValue.toString()}`);
  } catch (error) {
    console.error("❌ ERROR: Failed to interact with the contract at address", CONFIG.CONTRACT_ADDRESS);
    console.error("   Possible causes:");
    console.error("   1. The contract address in 'src/config.ts' is incorrect.");
    console.error("   2. The contract has not been deployed to the local network.");
    process.exit(1);
  }

  console.log("=".repeat(50));
  console.log("\n🎉 Congratulations! Your environment is set up correctly.");
}

// Execute the test function
testConnection().catch(() => {
    process.exit(1);
});
