require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const taskRoutes = require('./routes/task.routes');

const { errorHandler } = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000
mongoose.connect(process.env.DB_URL)
  .then(() => {
    console.log('Подключено к MongoDB');
    app.listen(process.env.PORT, () => {
      console.log(`Сервер запущен на порту ${process.env.PORT}`)
      console.log(`Сервер работает по адресу: http://localhost:${PORT}`)
    });
  })
  .catch(err => console.error('Ошибка подключения к БД:', err));