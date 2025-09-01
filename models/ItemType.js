import mongoose from "mongoose";

const itemTypeSchema = new mongoose.Schema(
  {
    item_type_id: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    size: {
      type: String,
      default: "",
    },
    color: {
      type: String,
      default: "",
    },
    weight: {
      type: Number,
      default: 0,
    },
    medical_type: {
      type: String,
      enum: ["MEDICAL", "NON_MEDICAL"],
      default: "NON_MEDICAL",
    },
    specs: {
      type: String,
      default: "",
    },
    corporate_id: {
      type: String,
      required: true,
    },
    created_by: {
      type: String,
      required: true,
    },
    updated_by: {
      type: String,
      required: true,
    },
    deleted: {
      type: String,
      enum: ["YES", "NO"],
      default: "NO",
    },
    corporates: {
      corporate_id: String,
      name: String,
      code: String,
    },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  }
);

const ItemType =
  mongoose.models.ItemType || mongoose.model("ItemType", itemTypeSchema);

export default ItemType;
