import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.get('/', (req, res) => {
   res.send(`Hello World ${process.env.HAMO_KEY}`);
});

app.get('/api/hamo', (req, res) => {
   console.log(req.body);
   res.json({
      message: 'Hello World',
   });
});

// post request to /api/chat
app.post('/api/chat', (req, res) => {
   console.log(req.body);
   res.json({
      message: 'Hello World',
   });
});
app.listen(3000, () => {
   console.log('Server is running on port 3000');
});
