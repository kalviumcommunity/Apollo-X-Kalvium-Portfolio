import mongoose from 'mongoose';

const ChangeRequestSchema = new mongoose.Schema({
    type: { type: String, required: true, enum: ['member', 'project', 'event', 'achievement', 'gallery'] },
    action: { type: String, required: true, enum: ['create', 'update', 'delete'] },
    targetId: { type: mongoose.Schema.Types.ObjectId, default: null },
    requestedBy: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    changes: { type: mongoose.Schema.Types.Mixed, default: {} },
    message: { type: String, required: true },
    rejectionReason: String,
    approvedAt: Date,
    rejectedAt: Date,
}, { timestamps: true });

export const ChangeRequest = mongoose.models.ChangeRequest || mongoose.model('ChangeRequest', ChangeRequestSchema);
