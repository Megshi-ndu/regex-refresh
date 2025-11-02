const mongoose = require('mongoose');


const CreditSchema = new mongoose.Schema({
farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
hectares: Number,
co2Tonnes: Number,
verified: { type: Boolean, default: false },
nftMinted: { type: Boolean, default: false },
metadataUri: String
}, { timestamps: true });


module.exports = mongoose.model('CarbonCredit', CreditSchema);