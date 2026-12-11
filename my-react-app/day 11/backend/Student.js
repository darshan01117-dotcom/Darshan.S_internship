import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    avatarUrl: { type: String, default: "" },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_document, student) => {
        student.id = student._id.toString();
        delete student._id;
        delete student.__v;
        return student;
      },
    },
  },
);

studentSchema.index({ email: 1 }, { unique: true });

export default mongoose.models.Student ||
  mongoose.model("Student", studentSchema);
