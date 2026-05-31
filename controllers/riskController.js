import { getRiskScore } from "../services/aiService.js";
import { updateRiskOnChain } from "../services/blockchainService.js";

export async function analyzeRisk(req, res) {
  try {
    const transactions = req.body;

    const aiResult = await getRiskScore(transactions);

    const blockchainResult = await updateRiskOnChain(aiResult.risk_score);

    let stateName = "Normal";

    if (blockchainResult.state === 1) stateName = "Suspicious";
    if (blockchainResult.state === 2) stateName = "Emergency";

    res.status(200).json({
      success: true,
      risk_score: aiResult.risk_score,
      confidence: aiResult.confidence,
      sustained_anomaly: aiResult.sustained_anomaly,
      blockchain_state: stateName,
      transaction_hash: blockchainResult.txHash
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
