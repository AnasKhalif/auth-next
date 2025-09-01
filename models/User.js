import mongoose from "mongoose";

const corporateSchema = new mongoose.Schema(
  {
    corporate_id: {
      type: String,
      required: true,
      unique: true,
    },
    code: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  }
);

const userSchema = new mongoose.Schema(
  {
    user_id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      default: null,
    },
    type: {
      type: String,
      enum: ["CLIENT", "ADMIN"],
      default: "CLIENT",
    },
    division_id: {
      type: String,
      default: "1",
    },
    level: {
      type: String,
      enum: ["ADMIN", "USER"],
      default: "USER",
    },
    corporates: corporateSchema,
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  }
);

const Corporate =
  mongoose.models.Corporate || mongoose.model("Corporate", corporateSchema);
const User = mongoose.models.User || mongoose.model("User", userSchema);

export { User, Corporate };
