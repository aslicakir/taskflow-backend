const express = require('express');
const taskController = require('../controllers/taskController');
const { validateTaskBody } = require('../middleware/taskValidation');
const { validateTaskListQuery } = require('../middleware/taskListValidation');

const router = express.Router();

router.get('/search', validateTaskListQuery, taskController.searchTasks);
router.get('/assignee/:assignee', validateTaskListQuery, taskController.listTasksByAssignee);
router.get('/', validateTaskListQuery, taskController.listTasks);
router.get('/:id', taskController.getTask);
router.post('/', validateTaskBody(), taskController.createTask);
router.put('/:id', validateTaskBody({ partial: true }), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
