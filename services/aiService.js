import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export async function getRiskScore(transactions) {
  const response = await axios.post(
    `${process.env.AI_SERVICE_URL}/compute-risk`,
    transactions
  );

  return response.data;
}
