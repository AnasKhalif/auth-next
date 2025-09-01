import connectDb from "../../../config/database.js";
import Item from "../../../models/Item.js";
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
    const {
      q,
      room_id,
      item_type_id,
      page = 1,
      limit = 10,
      status,
    } = req.query;

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Build query
    let query = { deleted: false };

    if (q) {
      query.item_id = { $regex: q, $options: "i" };
    }

    if (room_id) {
      query.room_id = room_id;
    }

    if (item_type_id) {
      query.item_type_id = item_type_id;
    }

    if (status) {
      query.status = status;
    }

    // Get total count
    const totalData = await Item.countDocuments(query);
    const totalPage = Math.ceil(totalData / limitNum);

    // Get data with pagination
    const items = await Item.find(query)
      .skip(skip)
      .limit(limitNum)
      .sort({ created_at: -1 });

    const response = {
      code: 0,
      message: "Success",
      requestId: uuidv4().replace(/-/g, ""),
      data: items,
      pageInfo: {
        page: pageNum,
        total_data: totalData,
        total_page: totalPage,
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Items list error:", error);
    res.status(500).json({
      code: 1,
      message: "Internal server error",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }
}
