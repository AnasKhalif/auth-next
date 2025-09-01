import connectDb from "../../../config/database.js";
import InTransaction from "../../../models/InTransaction.js";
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

export default async function handler(req, res) {
  if (req.method !== "GET") {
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
    const { q, page = 1, limit = 10 } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Build query
    let query = { deleted: "NO" };
    if (q) {
      query.$or = [
        { code: { $regex: q, $options: "i" } },
        { "corporates.name": { $regex: q, $options: "i" } },
      ];
    }

    // Get total count
    const totalData = await InTransaction.countDocuments(query);
    const totalPage = Math.ceil(totalData / limitNum);

    // Get data with pagination
    const transactions = await InTransaction.find(query)
      .skip(skip)
      .limit(limitNum)
      .sort({ created_at: -1 });

    const response = {
      code: 0,
      message: "Success",
      requestId: uuidv4().replace(/-/g, ""),
      data: transactions,
      pageInfo: {
        page: pageNum,
        total_data: totalData,
        total_page: totalPage,
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Transactions list error:", error);
    res.status(500).json({
      code: 1,
      message: "Internal server error",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }
}
