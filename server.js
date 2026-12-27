const express = require('express');
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;
let tasks = [];
let nextId = 1;
app.get('/', (req, res) => res.json({message:'Task API is running'}));
app.get('/health', (req, res) => res.json({status:'alive'}));
app.get('/ready', (req, res) => res.json({status:'ready'}));
app.get('/tasks', (req, res) => res.json(tasks));
app.post('/tasks', (req, res) => {
  const {title} = req.body || {};
  if (typeof title !== 'string' || !title.trim()) return res.status(400).json({error:'A non-empty title is required'});
  const task = {id:nextId++, title:title.trim(), completed:false};
  tasks.push(task);
  res.status(201).json(task);
});
app.delete('/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!tasks.some(t => t.id === id)) return res.status(404).json({error:'Task not found'});
  tasks = tasks.filter(t => t.id !== id);
  res.json({message:'Task deleted'});
});
app.listen(PORT, '0.0.0.0', () => console.log(`Task API running on port ${PORT}`));
