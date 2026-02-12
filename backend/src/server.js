import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import notesRoutes from './routes/notesRoutes.js';

import { connectDB } from './config/db.js';
import rateLimiter from './middleware/rateLimiter.js';

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
);
app.use(rateLimiter);

app.use('/api/notes', notesRoutes);

/*

app.get('/api/notes', (req, res) => {
  res.status(200).send('you got 10 notes');
});

app.post('/api/notes', (req, res) => {
  res.status(201).json({ message: 'post created successfully!' });
});

app.put('/api/notes/:id', (req, res) => {
  res.status(200).json({ message: 'post updated successfully!' });
});

app.delete('/api/notes/:id', (req, res) => {
  res.status(200).json({ message: 'post deleted successfully!' });
});
*/
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log('Server started on PORT:', PORT);
  });
});

//mongodb+srv://navepala_db_user:dJ04lurEsQydzKHK@cluster0.z68hyvg.mongodb.net/?appName=Cluster0
