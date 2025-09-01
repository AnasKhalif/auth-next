import connectDb from "../../../config/database.js";
import { User } from "../../../models/User.js";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      code: 1,
      message: "Method not allowed",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }

  await connectDb();

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        code: 1,
        message: "Email and password are required",
        requestId: uuidv4().replace(/-/g, ""),
      });
    }

    // Find user by email
    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(401).json({
        code: 1,
        message: "Invalid credentials",
        requestId: uuidv4().replace(/-/g, ""),
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        signature: {
          iv: uuidv4().replace(/-/g, ""),
          encryptedData:
            uuidv4().replace(/-/g, "") +
            uuidv4().replace(/-/g, "") +
            uuidv4().replace(/-/g, ""),
        },
      },
      process.env.JWT_SECRET,
      { expiresIn: "10h" }
    );

    const response = {
      code: 0,
      message: "Success",
      requestId: uuidv4().replace(/-/g, ""),
      data: {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        type: user.type,
        token: token,
        division_id: user.division_id,
        level: user.level,
        corporates: user.corporates,
      },
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      code: 1,
      message: "Internal server error",
      requestId: uuidv4().replace(/-/g, ""),
    });
  }
}
