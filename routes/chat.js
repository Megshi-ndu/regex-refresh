const express = require('express');
const axios = require('axios');
require('dotenv').config();
const router = express.Router();


router.post('/', async (req, res) => {
// expects {message, context}
const { message } = req.body;
try {
const resp = await axios.post(
'https://api-inference.huggingface.co/models/gpt2',
{ inputs: message },
{ headers: { Authorization: `Bearer ${process.env.HF_API_KEY}` } }
);
res.json(resp.data);
} catch (err) {
console.error(err.response?.data || err.message);
res.status(500).json({ error: 'Chat service error' });
}
});


module.exports = router;