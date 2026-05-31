import { ethers } from "ethers";
import dotenv from "dotenv";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

import { provider } from "../config/provider.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const abiPath = join(__dirname, "../abi/AdaptiveSecurity.json");
const abiFile = await readFile(abiPath, "utf8");
const abi = JSON.parse(abiFile);

function getContract() {
  const privateKey = process.env.PRIVATE_KEY;
  const contractAddress = process.env.CONTRACT_ADDRESS;

  if (!privateKey || privateKey === "YOUR_PRIVATE_KEY") {
    throw new Error(
      "PRIVATE_KEY is not set or is a placeholder in .env"
    );
  }

  if (!contractAddress || contractAddress === "YOUR_DEPLOYED_CONTRACT") {
    throw new Error(
      "CONTRACT_ADDRESS is not set or is a placeholder in .env"
    );
  }

  const walletInstance = new ethers.Wallet(privateKey, provider);

  return new ethers.Contract(contractAddress, abi, walletInstance);
}

export async function updateRiskOnChain(riskScore) {
  const contract = getContract();
  const tx = await contract.updateRiskState(Math.round(riskScore));
  const receipt = await tx.wait();
  const state = await contract.currentState();

  return {
    txHash: receipt.hash,
    state: Number(state)
  };
}
