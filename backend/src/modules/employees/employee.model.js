import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
  employeeId: { type: String, required: true, unique: true, uppercase: true, trim: true },
  firstName: { type: String, required: true, trim: true, maxlength: 60 },
  lastName: { type: String, required: true, trim: true, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department', required: true },
  designation: { type: String, required: true, trim: true, maxlength: 100 },
  salary: { type: Number, required: true, min: 0 },
  joiningDate: { type: Date, required: true },
  status: { type: String, enum: ['ACTIVE', 'INACTIVE', 'ON_LEAVE'], default: 'ACTIVE' }
}, { timestamps: true });

employeeSchema.index({ firstName: 1, lastName: 1 });
employeeSchema.index({ department: 1, status: 1 });
employeeSchema.index({ email: 1 }, { unique: true });
export const Employee = mongoose.model('Employee', employeeSchema);
