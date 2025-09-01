import connectDb from "../../../../../config/database.js";
import Item from "../../../../../models/Item.js";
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
  if (req.method !== "POST") {
    return res.status(405).json({
      code: 1,
      message: "Method not allowed",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }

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

  try {
    const { item_type_id, room_id, corporate_id } = req.body;
    const user_id = uuidv4().replace(/-/g, ""); // In real app, get from token

    const updatedItem = await Item.findOneAndUpdate(
      { item_id, deleted: false },
      {
        $set: {
          item_type_id,
          room_id,
          corporate_id,
          updated_by: user_id,
          updated_at: new Date(),
          // Update nested objects as well
          "item_types.item_type_id": item_type_id,
          "rooms.room_id": room_id,
          "corporates.corporate_id": corporate_id,
        },
      },
      { new: true }
    );

    if (!updatedItem) {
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
      data: updatedItem,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Item update error:", error);
    res.status(500).json({
      code: 1,
      message: "Internal server error",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }
}
