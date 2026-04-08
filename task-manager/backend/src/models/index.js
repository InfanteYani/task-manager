const User = require('./models/users');
const User = require('./models/task');


//un usuario tiene muchas tareas 
User.hasMany(Task);

//una tarea pertenece a un usuario
Task.belongsTo(User);

module.exports = {User,Task};
