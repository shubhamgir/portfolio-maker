import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import portfolioRouter from './routes/portfolio';
import feedbackRouter from './routes/feedback';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/portfolio', portfolioRouter);
app.use('/api/feedback', feedbackRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
