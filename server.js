import express from 'express';

const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});

app.get('/hello', (req, res) => {
  res.send('Hello from Backend!');
});

app.get('/api/data', (req, res) => {
  res.json({
    course: 'Full Stack',
    lesson: 9,
    topics: ['Node.js', 'Express'],
  });
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});
