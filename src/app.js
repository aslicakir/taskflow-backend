const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();

app.use(logger);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'TaskFlow API çalışıyor.' });
});

app.use('/api/tasks', taskRoutes);
app.use('/api/reports', reportRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'İstenen uç nokta bulunamadı.' });
});

app.use((err, req, res, next) => {
  console.error(err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Geçerli bir JSON isteği gönderilmelidir.' });
  }
  return res.status(500).json({ message: 'Sunucuda beklenmeyen bir hata oluştu.' });
});

module.exports = app;
