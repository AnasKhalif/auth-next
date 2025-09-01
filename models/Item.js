import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    item_id: {
      type: String,
      required: true,
      unique: true,
    },
    item_type_id: {
      type: String,
      required: true,
    },
    room_id: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: [
        "REGISTERED",
        "WASH",
        "CLEAN",
        "STORED",
        "SENT",
        "USED",
        "DIRT",
        "DEFECT",
      ],
      default: "REGISTERED",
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
    last_status: {
      type: String,
      default: "REGISTERED",
    },
    wash_count: {
      type: Number,
      default: 0,
    },
    deleted: {
      type: Boolean,
      default: false,
    },
    vendor_id: {
      type: String,
      default: null,
    },
    procurement_date: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
      default: null,
    },
    reff_id: {
      type: String,
      default: null,
    },
    item_types: {
      item_type_id: String,
      name: String,
      medical_type: String,
    },
    rooms: {
      room_id: String,
      name: String,
    },
    corporates: {
      corporate_id: String,
      name: String,
      code: String,
    },
    vendors: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  }
);

const Item = mongoose.models.Item || mongoose.model("Item", itemSchema);

export default Item;
