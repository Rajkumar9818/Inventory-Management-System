import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Define the user database schema.
const userSchema = new mongoose.Schema(
  {
    // Store the user's full name.
    name: {
      type: String,
      required: true,
      trim: true
    },

    // Store the user's email address.
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    // Store the hashed password.
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    },

    // Define the user's application role.
    role: {
      type: String,
      enum: ["ADMIN", "VIEWER"],
      default: "VIEWER"
    },

    // Allow administrators to activate or deactivate accounts.
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    // Automatically maintain createdAt and updatedAt.
    timestamps: true
  }
);

// Hash the password before saving a modified password.
userSchema.pre("save", async function () {
  // Skip hashing if the password has not changed.
  if (!this.isModified("password")) return;

  // Generate a password hash using bcrypt.
  this.password = await bcrypt.hash(this.password, 12);
});

// Compare the entered password with the stored password hash.
userSchema.methods.comparePassword = async function (enteredPassword) {
  // Return true when the passwords match.
  return bcrypt.compare(enteredPassword, this.password);
};

// Create and export the User model.
const User = mongoose.model("User", userSchema);

export default User;