import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 500, default: '' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

departmentSchema.index({ name: 1 }, { unique: true });
export const Department = mongoose.model('Department', departmentSchema);
