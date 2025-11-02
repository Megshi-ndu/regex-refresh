const mongoose = require('mongoose');


const UserSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true },
passwordHash: { type: String, required: true },
role: { type: String, enum: ['farmer','verifier','admin'], default: 'farmer' },
walletAddress: { type: String },
tokensEarned: { type: Number, default: 0 },
accessibility: {
highContrast: { type: Boolean, default: false },
largeText: { type: Boolean, default: false }
}
}, { timestamps: true });


module.exports = mongoose.model('User', UserSchema);