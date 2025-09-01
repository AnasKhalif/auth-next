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
      corporate_id,
      item_type_id,
      room_id,
      reff_id,
      procurement_date,
      total_qty,
      details,
    } = req.body;

    if (!details || !Array.isArray(details) || details.length === 0) {
      return res.status(400).json({
        code: 1,
        message: "Details array is required",
        requestId: uuidv4().replace(/-/g, ""),
      });
    }

    const createdItems = [];
    const user_id = uuidv4().replace(/-/g, ""); // In real app, get from token

    for (const detail of details) {
      const newItem = new Item({
        item_id: detail.item_id,
        item_type_id,
        room_id,
        status: "REGISTERED",
        corporate_id,
        created_by: user_id,
        updated_by: user_id,
        last_status: "REGISTERED",
        wash_count: 0,
        deleted: false,
        vendor_id: null,
        procurement_date: new Date(procurement_date),
        description: null,
        reff_id: reff_id || null,
        item_types: {
          item_type_id,
          name: "Sample Item Type", // In real app, fetch from ItemType collection
          medical_type: "MEDICAL",
        },
        rooms: {
          room_id,
          name: "Sample Room", // In real app, fetch from Room collection
        },
        corporates: {
          corporate_id,
          name: "Sample Corp", // In real app, fetch from Corporate collection
          code: "SC",
        },
        vendors: null,
      });

      await newItem.save();
      createdItems.push(newItem);
    }

    const response = {
      code: 0,
      message: "Success",
      requestId: uuidv4().replace(/-/g, ""),
      data: {
        message: `${createdItems.length} items created successfully`,
        items: createdItems,
      },
    };

    res.status(201).json(response);
  } catch (error) {
    console.error("Batch create items error:", error);
    res.status(500).json({
      code: 1,
      message: "Internal server error",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }
}
