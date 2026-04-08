//conexion a base de datos 
//importamos sequelize
const {sequelize}=require('sequelize');

//crear conexion a mysql
const sequelize = new Sequelize('taskmanager', 'root', {
    host:'localhost',
    dialect:'mysql'
});

//probar conexion 
sequelize.authenticate()
.then(()=>console.log('conexion existosa'))
.catch(err =>console.error('fallo la conexion',err))

module.exports = sequelize 