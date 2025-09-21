import express from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const client = new OpenAI({});
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
   res.send(`Hello World ${process.env.HAMO_KEY}`);
});

app.get('/api/hamo', (req, res) => {
   res.json({
      message: 'Hello World',
   });
});

app.post('/api/chat', async (req, res) => {
   const { prompt } = req.body;
   const response = await client.responses.create({
      model: 'gpt-4o-mini',
      input: prompt,
      temperature: 0.2,
      max_output_tokens: 100,
   });
   console.log(response.output_text);
   res.json({
      message: response.output_text,
   });
});
app.listen(3000, () => {
   console.log('Server is running on port 3000');
});
