import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

adminSchema.methods.correctPassword = async function (password) {
  return await bcrypt.compare(password, this.passwordHash);
};

const Admin = mongoose.model('Admin', adminSchema);
export default Admin;
