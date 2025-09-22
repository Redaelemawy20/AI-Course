import express from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import z from 'zod';
import { conversationRepository } from './repositories/conversation.repository';
import { chatService } from './services/chat.service';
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
const chatSchema = z.object({
   prompt: z
      .string()
      .trim()
      .min(1, 'Prompt is required')
      .max(1000, 'Prompt is tooo long (max 1000 characters'),
   conversationId: z.string().uuid(),
});
app.post('/api/chat', async (req, res) => {
   const parsResult = chatSchema.safeParse(req.body);
   if (!parsResult.success) {
      res.status(400).json(parsResult.error.format());
      return;
   }
   const { prompt, converstionId } = req.body;
   try {
      const response = await chatService.sendMessage(prompt, converstionId);
      res.json({
         message: response.message,
      });
   } catch (error) {
      res.status(500).json({ error: 'Failed to generate a response' });
   }
});
app.listen(3000, () => {
   console.log('Server is running on port 3000');
});
