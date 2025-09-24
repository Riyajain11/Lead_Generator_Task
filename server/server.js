import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import leadRoutes from './routes/leadRoutes.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    const app = express();
    app.use(cors());
    app.use(express.json());

    app.use('/api/leads', leadRoutes);

    app.get('/', (req, res) => res.send('Lead Management API running'))
    
    app.use((err, req, res ,next) => {
      console.error('Internal Server Error:', err.stack);
      res.status(500).json({ message: 'INternal Server Error' });
    });

    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

startServer();