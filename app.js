require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.disable('x-powered-by');
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5050;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/corkboard';
const JWT_SECRET = process.env.JWT_SECRET || 'change-me-in-production';


/* =========================================================================
   DATABASE SCHEMA
   ========================================================================= */

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  passwordHash: {
    type: String,
    required: true
  }
}, { timestamps: true });

const noteSchema = new mongoose.Schema({
  id: { type: String, required: true },
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  w: { type: Number, required: true },
  h: { type: Number, required: true },
  color: { type: String, default: 'yellow' },
  text: { type: String, default: '' }
}, { _id: false });

const connectionSchema = new mongoose.Schema({
  id: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true }
}, { _id: false });

const boardSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  notes: { type: [noteSchema], default: [] },
  connections: { type: [connectionSchema], default: [] }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
const Board = mongoose.model('Board', boardSchema);


/* =========================================================================
   AUTH HELPERS
   ========================================================================= */

function createToken(user) {
  return jwt.sign(
    { userId: user._id.toString(), email: user.email },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

function serializeUser(user) {
  return {
    id: user._id.toString(),
    email: user.email
  };
}

function getBearerToken(headerValue) {
  if (!headerValue || !headerValue.startsWith('Bearer ')) {
    return null;
  }
  return headerValue.slice(7);
}

async function requireAuth(req, res, next) {
  try {
    const token = getBearerToken(req.headers.authorization);
    if (!token) {
      return res.status(401).json({ error: 'Missing auth token' });
    }

    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.userId);
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function validateCredentials(email, password) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedPassword = String(password || '');

  if (!normalizedEmail || !normalizedPassword) {
    return { error: 'Email and password are required' };
  }

  if (!normalizedEmail.includes('@')) {
    return { error: 'Enter a valid email address' };
  }

  if (normalizedPassword.length < 6) {
    return { error: 'Password must be at least 6 characters long' };
  }

  return {
    email: normalizedEmail,
    password: normalizedPassword
  };
}

async function findOrCreateBoard(userId) {
  let board = await Board.findOne({ userId });
  if (!board) {
    board = await Board.create({ userId, notes: [], connections: [] });
  }
  return board;
}


/* =========================================================================
   AUTH ROUTES
   ========================================================================= */

app.post('/api/auth/signup', async (req, res) => {
  try {
    const parsed = validateCredentials(req.body.email, req.body.password);
    if (parsed.error) {
      return res.status(400).json({ error: parsed.error });
    }

    const existingUser = await User.findOne({ email: parsed.email });
    if (existingUser) {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(parsed.password, 10);
    const user = await User.create({
      email: parsed.email,
      passwordHash
    });

    await Board.create({ userId: user._id, notes: [], connections: [] });

    res.status(201).json({
      token: createToken(user),
      user: serializeUser(user)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create account' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const parsed = validateCredentials(req.body.email, req.body.password);
    if (parsed.error) {
      return res.status(400).json({ error: parsed.error });
    }

    const user = await User.findOne({ email: parsed.email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const passwordOk = await bcrypt.compare(parsed.password, user.passwordHash);
    if (!passwordOk) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    res.json({
      token: createToken(user),
      user: serializeUser(user)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to sign in' });
  }
});

app.get('/api/auth/me', requireAuth, async (req, res) => {
  res.json({ user: serializeUser(req.user) });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    checkedAt: new Date().toISOString()
  });
});


/* =========================================================================
   BOARD ROUTES
   ========================================================================= */

app.get('/api/board', requireAuth, async (req, res) => {
  try {
    const board = await findOrCreateBoard(req.user._id);
    res.json({ notes: board.notes, connections: board.connections });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load board' });
  }
});

app.put('/api/board', requireAuth, async (req, res) => {
  try {
    const { notes, connections } = req.body;
    if (!Array.isArray(notes) || !Array.isArray(connections)) {
      return res.status(400).json({ error: 'notes and connections must be arrays' });
    }

    const board = await findOrCreateBoard(req.user._id);
    board.notes = notes;
    board.connections = connections;
    await board.save();

    res.json({ notes: board.notes, connections: board.connections });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save board' });
  }
});

app.delete('/api/board', requireAuth, async (req, res) => {
  try {
    const board = await findOrCreateBoard(req.user._id);
    board.notes = [];
    board.connections = [];
    await board.save();

    res.json({ notes: [], connections: [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to clear board' });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API route not found' });
});


/* =========================================================================
   SERVER STARTUP
   ========================================================================= */

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Corkboard API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
