import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import leadRoutes from './routes/leadRoutes.js';

dotenv.config();
const PORT = process.env.PORT || 5000;

await connectDB(); // connect before starting

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use('/api/leads', leadRoutes);

// simple root
app.get('/', (req, res) => res.send('Lead Management API running'));

// error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
