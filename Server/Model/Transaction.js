const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  description: { type: String, required: true },
  amount: { type: Number, required: true },
  type: { type: String, enum: ['Income', 'Expense'], required: true },
  category: { type: String },
  date: { type: Date, default: Date.now },
  notes: { type: String },
});

module.exports = mongoose.model('Transaction', transactionSchema);
