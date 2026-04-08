const express = require('express');
const router = express.Router();

const auth = require('../controllers/authController');
const task = require('../controllers/taskController');
const verificarToken = require('../middlewares/auth');

//rutas de autenticacion
router.post('/register',auth.register);
router.post('/login',auth.login);

//rutas protegidas
router.get('task',verificarToken,task.getTasks);
router.post('/task',verificarToken,task.createTask);
router.put('/task/:id',verificarToken,task.updateTask);
router.delete('/task/:id',verificarToken,task.deleteTask);

module.exports = router;