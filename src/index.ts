import { ethers } from "ethers";
import { STORAGE_ABI } from "./storageABI";
import { CONFIG } from "./config";

/**
 * Class to interact with the Storage contract
 */
export class StorageContract {
  public provider: ethers.JsonRpcProvider;
  public wallet: ethers.Wallet;
  public contract: ethers.Contract;

  constructor() {
    // Connect to the local RPC provider (Anvil/Hardhat)
    this.provider = new ethers.JsonRpcProvider(CONFIG.RPC_URL);
    
    // Create a wallet with the private key
    this.wallet = new ethers.Wallet(CONFIG.PRIVATE_KEY, this.provider);
    
    // Create a contract instance
    this.contract = new ethers.Contract(
      CONFIG.CONTRACT_ADDRESS,
      STORAGE_ABI,
      this.wallet
    );
  }

  /**
   * Stores a value in the contract
   * @param value - Value to store
   * @returns Transaction hash
   */
  async store(value: number | string): Promise<string> {
    try {
      console.log(`🔄 Storing value: ${value}`);
      
      // Call the store function of the contract
      const transaction = await this.contract.store(value);
      
      console.log(`⏳ Transaction sent: ${transaction.hash}`);
      
      // Wait for confirmation
      const receipt = await transaction.wait();
      
      console.log(`✅ Transaction confirmed in block: ${receipt.blockNumber}`);
      console.log(`💰 Gas used: ${receipt.gasUsed.toString()}`);
      
      return transaction.hash;
    } catch (error) {
      console.error("❌ Error storing value:", error);
      throw error;
    }
  }

  /**
   * Retrieves the stored value from the contract
   * @returns The stored value
   */
  async retrieve(): Promise<bigint> {
    try {
      console.log("🔍 Retrieving stored value...");
      
      // Call the retrieve function of the contract
      const value = await this.contract.retrieve();
      
      console.log(`📊 Stored value: ${value.toString()}`);
      
      return value;
    } catch (error) {
      console.error("❌ Error retrieving value:", error);
      throw error;
    }
  }

  /**
   * Gets contract information
   */
  async getContractInfo(): Promise<void> {
    try {
      console.log("\n📋 Contract Information:");
      console.log(`🏠 Contract address: ${CONFIG.CONTRACT_ADDRESS}`);
      console.log(`🔗 RPC URL: ${CONFIG.RPC_URL}`);
      console.log(`👤 Wallet address: ${this.wallet.address}`);
      
      // Get wallet balance
      const balance = await this.provider.getBalance(this.wallet.address);
      console.log(`💰 Wallet balance: ${ethers.formatEther(balance)} ETH`);
      
      // Get current block number
      const blockNumber = await this.provider.getBlockNumber();
      console.log(`📦 Current block: ${blockNumber}`);
      
    } catch (error) {
      console.error("❌ Error getting contract info:", error);
      throw error;
    }
  }
}

/**
 * Main function to run commands from the command line
 */
async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const command = args[0];
  const value = args[1];

  const storageContract = new StorageContract();

  try {
    switch (command) {
      case "store":
        if (!value) {
          console.error("❌ Error: You must provide a value to store");
          console.log("💡 Usage: npm run store <value>");
          process.exit(1);
        }
        const hash = await storageContract.store(value);
        console.log(`🎉 Value stored successfully! Hash: ${hash}`);
        break;

      case "retrieve":
        const storedValue = await storageContract.retrieve();
        console.log(`🎯 Retrieved value: ${storedValue.toString()}`);
        break;

      case "info":
        await storageContract.getContractInfo();
        break;

      case "demo":
        console.log("🚀 Running full demo...\n");
        
        // Show contract information
        await storageContract.getContractInfo();
        
        console.log("\n" + "=".repeat(50));
        
        // Retrieve current value
        console.log("\n📖 1. Retrieving current value:");
        const currentValue = await storageContract.retrieve();
        
        console.log("\n📝 2. Storing new value (42):");
        await storageContract.store(42);
        
        console.log("\n📖 3. Retrieving value after storing:");
        await storageContract.retrieve();
        
        console.log("\n🎉 Demo completed successfully!");
        break;

      default:
        console.log("📚 Available commands:");
        console.log("  • npm run store <value>  - Store a value");
        console.log("  • npm run retrieve       - Retrieve the stored value");
        console.log("  • npm run dev info       - Show contract information");
        console.log("  • npm run dev demo       - Run full demo");
        console.log("\n💡 Examples:");
        console.log("  npm run store 123");
        console.log("  npm run retrieve");
        break;
    }
  } catch (error) {
    console.error("💥 Error in application:", error);
    process.exit(1);
  }
}

// Run main function if the file is executed directly
if (require.main === module) {
  main().catch((error) => {
    console.error("💥 Fatal error:", error);
    process.exit(1);
  });
}

export default StorageContract;
