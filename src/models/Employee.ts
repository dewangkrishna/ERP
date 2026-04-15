import mongoose from 'mongoose';

const EmployeeSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // e.g. BF-L-001
  name: { type: String, required: true },
  role: { type: String, required: true },
  skill: { type: String, default: 'Junior' },
  phone: { type: String },
  status: { type: String, default: 'Active' },
}, { timestamps: true });

export default mongoose.models.Employee || mongoose.model('Employee', EmployeeSchema);
