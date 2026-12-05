const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(logger);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'TaskFlow API çalışıyor.' });
});

app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'İstenen uç nokta bulunamadı.' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Sunucuda beklenmeyen bir hata oluştu.' });
});

module.exports = app;
