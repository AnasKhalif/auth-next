import connectDb from "../../../../config/database.js";
import InTransaction from "../../../../models/InTransaction.js";
import { v4 as uuidv4 } from "uuid";
import jwt from "jsonwebtoken";

// Middleware to verify JWT token
const verifyToken = (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.substring(7);
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
};

// Generate transaction code
const generateTransactionCode = (corporateCode) => {
  const year = new Date().getFullYear();
  const month = String(new Date().getMonth() + 1).padStart(2, "0");
  const sequence = "0001"; // In real app, get next sequence from database
  return `IN-${corporateCode}${year}${month}-${sequence}`;
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      code: 1,
      message: "Method not allowed",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }

  // Verify token
  const decoded = verifyToken(req);
  if (!decoded) {
    return res.status(401).json({
      code: 1,
      message: "Unauthorized",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }

  await connectDb();

  try {
    const {
      code,
      transaction_date,
      wash_type = "NORMAL",
      infectious_type = "NON_INFECTIOUS",
      total_weight = 0,
      total_weight_scales = 0,
      total_qty,
      corporate_id,
      details,
    } = req.body;

    if (!details || !Array.isArray(details) || details.length === 0) {
      return res.status(400).json({
        code: 1,
        message: "Details array is required",
        requestId: uuidv4().replace(/-/g, ""),
      });
    }

    const user_id = uuidv4().replace(/-/g, ""); // In real app, get from token
    const transactionId = uuidv4().replace(/-/g, "");
    const transactionCode = code || generateTransactionCode("MCP");

    const newTransaction = new InTransaction({
      in_transaction_id: transactionId,
      code: transactionCode,
      transaction_date: transaction_date
        ? new Date(transaction_date)
        : new Date(),
      total_qty,
      wash_type,
      infectious_type,
      total_weight,
      total_weight_scales,
      status: "PENDING",
      created_by: user_id,
      updated_by: user_id,
      corporate_id,
      deleted: "NO",
      corporates: {
        corporate_id,
        code: "MCP", // In real app, fetch from Corporate collection
        name: "Sample Corp",
      },
      details,
    });

    await newTransaction.save();

    const response = {
      code: 0,
      message: "Success",
      requestId: uuidv4().replace(/-/g, ""),
      data: {
        in_transaction_id: newTransaction.in_transaction_id,
        code: newTransaction.code,
        transaction_date: newTransaction.transaction_date,
        total_qty: newTransaction.total_qty,
        wash_type: newTransaction.wash_type,
        infectious_type: newTransaction.infectious_type,
        total_weight: newTransaction.total_weight,
        total_weight_scales: newTransaction.total_weight_scales,
        status: newTransaction.status,
        created_at: newTransaction.created_at,
        created_by: newTransaction.created_by,
        updated_at: newTransaction.updated_at,
        updated_by: newTransaction.updated_by,
        corporate_id: newTransaction.corporate_id,
        deleted: newTransaction.deleted,
      },
    };

    res.status(201).json(response);
  } catch (error) {
    console.error("Transaction create error:", error);
    res.status(500).json({
      code: 1,
      message: "Internal server error",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }
}
