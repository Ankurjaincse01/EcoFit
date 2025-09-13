import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",  // Changed from "userAuth" to match your user model
      required: true
    },
    courseIds: [{
      type: Number,
      required: true
    }],
    enrolledAt: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ["active", "completed", "dropped"],
      default: "active"
    },
    price: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      required: true,
      default: "USD"
    },
    paymentStatus: {
      type: String,
      enum: ["paid", "pending", "failed"],
      required: true
    },
    paymentMethod: {
      type: String,
      required: true
    },
    transactionId: {
      type: String,
      required: true
    },
    paymentDate: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);

const Enrollment = mongoose.model("Enrollment", enrollmentSchema);
export default Enrollment;