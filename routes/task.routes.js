const express = require('express');
const router = express.Router();
const { z } = require('zod');
const taskController = require('../controllers/task.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validate.middleware');

const taskSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Название обязательно ниггггггаа'),
    description: z.string().optional()
  })
});

router.use(authenticate);

router.post('/', validate(taskSchema), taskController.createTask);
router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTaskById);
router.patch('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;