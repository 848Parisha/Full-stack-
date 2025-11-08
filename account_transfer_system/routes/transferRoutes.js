const express = require('express');
const router = express.Router();
const Account = require('../models/Account');

// Create sample accounts (for testing purpose only)
router.post('/create', async (req, res) => {
  try {
    const { username, balance } = req.body;
    const newAcc = new Account({ username, balance });
    await newAcc.save();
    res.json({ message: 'Account created successfully', account: newAcc });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all accounts (for checking balances)
router.get('/accounts', async (req, res) => {
  const accounts = await Account.find();
  res.json(accounts);
});

// Transfer money between accounts (without transactions)
router.post('/transfer', async (req, res) => {
  const { sender, receiver, amount } = req.body;
  if (!sender || !receiver || !amount || amount <= 0) {
    return res.status(400).json({ error: 'Invalid input data' });
  }

  try {
    const senderAcc = await Account.findOne({ username: sender });
    const receiverAcc = await Account.findOne({ username: receiver });

    if (!senderAcc || !receiverAcc) {
      return res.status(404).json({ error: 'Sender or receiver account not found' });
    }

    if (senderAcc.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance for transfer' });
    }

    // Sequential updates (no transaction)
    senderAcc.balance -= amount;
    await senderAcc.save();

    receiverAcc.balance += amount;
    await receiverAcc.save();

    res.json({
      message: `Transferred $${amount} from ${sender} to ${receiver}`,
      senderNewBalance: senderAcc.balance,
      receiverNewBalance: receiverAcc.balance
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
