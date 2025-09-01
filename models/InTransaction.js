import mongoose from "mongoose";

const inTransactionDetailSchema = new mongoose.Schema({
  item_id: {
    type: String,
    required: true,
  },
});

const inTransactionSchema = new mongoose.Schema(
  {
    in_transaction_id: {
      type: String,
      required: true,
      unique: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
    },
    transaction_date: {
      type: Date,
      required: true,
    },
    total_qty: {
      type: Number,
      required: true,
    },
    wash_type: {
      type: String,
      enum: ["NORMAL", "INTENSIVE"],
      default: "NORMAL",
    },
    infectious_type: {
      type: String,
      enum: ["INFECTIOUS", "NON_INFECTIOUS"],
      default: "NON_INFECTIOUS",
    },
    total_weight: {
      type: Number,
      default: 0,
    },
    total_weight_scales: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["PENDING", "PROCESSING", "COMPLETED", "CANCELLED"],
      default: "PENDING",
    },
    created_by: {
      type: String,
      required: true,
    },
    updated_by: {
      type: String,
      required: true,
    },
    corporate_id: {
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
      code: String,
      name: String,
    },
    details: [inTransactionDetailSchema],
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  }
);

const InTransaction =
  mongoose.models.InTransaction ||
  mongoose.model("InTransaction", inTransactionSchema);

export default InTransaction;
