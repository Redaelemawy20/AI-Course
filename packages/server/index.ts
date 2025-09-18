import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.get('/', (req, res) => {
   res.send(`Hello World ${process.env.HAMO_KEY}`);
});

app.get('/api/hamo', (req, res) => {
   res.json({
      message: 'Hello World',
   });
});
app.listen(3000, () => {
   console.log('Server is running on port 3000');
});
