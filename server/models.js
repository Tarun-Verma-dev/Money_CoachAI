import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    item: { type: String, required: true, trim: true, maxlength: 120 },
    amount: { type: Number, required: true, min: 0.01 },
    category: {
      type: String,
      enum: [
        "Food & drink",
        "Groceries",
        "Transport",
        "Bills",
        "Shopping",
        "Health",
        "Other",
      ],
      default: "Other",
    },
    date: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
  },
  { timestamps: true }
);

const paymentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    amount: { type: Number, required: true, min: 0.01 },
    type: {
      type: String,
      enum: [
        "EMI",
        "Recharge",
        "Rent",
        "Electricity",
        "Internet",
        "Insurance",
        "Subscription",
        "Bill",
      ],
      default: "Bill",
    },
    recurring: { type: Boolean, default: false },
    dueDay: { type: Number, min: 1, max: 31, default: null },
    dueDate: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
  },
  { timestamps: true }
);

export const Expense = mongoose.model("Expense", expenseSchema);
export const Payment = mongoose.model("Payment", paymentSchema);
