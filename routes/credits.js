const express = require('express');
const CarbonCredit = require('../models/CarbonCredit');
const authMiddleware = (req,res,next)=>{ /* implement JWT check */ next(); };


const router = express.Router();


router.post('/submit', authMiddleware, async (req, res) => {
// farmer submits carbon data
const { hectares, co2Tonnes } = req.body;
const credit = new CarbonCredit({ farmer: req.user.id, hectares, co2Tonnes });
await credit.save();
res.json(credit);
});


router.get('/mine', authMiddleware, async (req, res) => {
const credits = await CarbonCredit.find({ farmer: req.user.id });
res.json(credits);
});


router.post('/:id/verify', authMiddleware, async (req, res) => {
// only verifier/admin
const credit = await CarbonCredit.findById(req.params.id);
credit.verified = true;
await credit.save();
res.json(credit);
});


module.exports = router;