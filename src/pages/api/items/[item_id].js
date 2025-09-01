import connectDb from "../../../../config/database.js";
import Item from "../../../../models/Item.js";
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
  const { item_id } = req.query;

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

  if (req.method === "GET") {
    try {
      const item = await Item.findOne({ item_id, deleted: false });

      if (!item) {
        return res.status(404).json({
          code: 1,
          message: "Item not found",
          requestId: uuidv4().replace(/-/g, ""),
        });
      }

      const response = {
        code: 0,
        message: "Success",
        requestId: uuidv4().replace(/-/g, ""),
        data: item,
      };

      res.status(200).json(response);
    } catch (error) {
      console.error("Item detail error:", error);
      res.status(500).json({
        code: 1,
        message: "Internal server error",
        requestId: uuidv4().replace(/-/g, ""),
      });
    }
  } else {
    return res.status(405).json({
      code: 1,
      message: "Method not allowed",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }
}
