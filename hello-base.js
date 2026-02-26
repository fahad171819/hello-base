# hello-base
// Simple Base RPC connection test import { ethers } from "ethers";  const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");  async function main() {   const blockNumber = await provider.getBlockNumber();   console.log("Connected to Base 🔵");   console.log("Current Block:", blockNumber); }  main();
// Simple Base RPC connection test
import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider("https://mainnet.base.org");

async function main() {
  const blockNumber = await provider.getBlockNumber();
  console.log("Connected to Base 🔵");
  console.log("Current Block:", blockNumber);
}

main();
