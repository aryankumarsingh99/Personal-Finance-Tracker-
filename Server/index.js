const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const connectDB = require('./db');
const Transaction = require('./Model/Transaction');

const app = express();
const PORT = process.env.PORT || 5000;

// Update CORS middleware here:
app.use(cors({
  origin: [
    "https://personal-finance-tracker-wo8n.vercel.app",
    "http://localhost:5173"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
}));

app.options('*', cors());

app.use(bodyParser.json());

connectDB();

// Get all transactions
app.get('/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get transaction by ID
app.get('/transactions/:id', async (req, res) => {
  try {
    const tx = await Transaction.findById(req.params.id);
    if (!tx) return res.status(404).json({ error: 'Transaction not found' });
    res.json(tx);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Add new transaction
app.post('/transactions', async (req, res) => {
  try {
    const newTx = new Transaction(req.body);
    await newTx.save();
    res.status(201).json(newTx);
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

// Edit transaction
app.put('/transactions/:id', async (req, res) => {
  try {
    const updatedTx = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedTx) return res.status(404).json({ error: 'Transaction not found' });
    res.json(updatedTx);
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

// Delete transaction
app.delete('/transactions/:id', async (req, res) => {
  try {
    const deletedTx = await Transaction.findByIdAndDelete(req.params.id);
    if (!deletedTx) return res.status(404).json({ error: 'Transaction not found' });
    res.json(deletedTx);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
