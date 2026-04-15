import mongoose from 'mongoose';

const AttendanceEntrySchema = new mongoose.Schema({
  status: { type: String, enum: ['Present', 'Absent'], required: true },
  reason: { type: String },
}, { _id: false });

const ShiftSchema = new mongoose.Schema({
  deploymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Deployment', required: true },
  shiftType: { type: String, required: true },
  payMode: { type: String, required: true },
  clientPayAmount: { type: String, required: true },
  companyPayAmount: { type: String, required: true },
  employees: [{ type: String }], // Array of Employee IDs (BF-L-001 etc)
  fromDate: { type: String, required: true },
  toDate: { type: String, required: true },
  attendance: {
    type: Map,
    of: {
      type: Map,
      of: AttendanceEntrySchema
    },
    default: {}
  }
}, { timestamps: true });

export default mongoose.models.Shift || mongoose.model('Shift', ShiftSchema);
