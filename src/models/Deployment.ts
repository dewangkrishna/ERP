import mongoose from 'mongoose';

const DeploymentSchema = new mongoose.Schema({
  site: { type: String, required: true },
  manager: { type: String, default: 'Unassigned' },
  status: { type: String, default: 'Ongoing' },
  color: { type: String, default: '#60a5fa' },
}, { timestamps: true });

export default mongoose.models.Deployment || mongoose.model('Deployment', DeploymentSchema);
