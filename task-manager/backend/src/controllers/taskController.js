const {task, Task}=require('../models');
//obtener las tareas
exports.getTasks=async(req,res)=>{
    const tasks = await Task.findAll({
    where:{UserId:req.user.id}//solo tareas de usuario
    });
    res.json(tasks);
};

//Crear tareas
exports.createTask=async(req,res)=>{
    const tasks = await Task.crate({
        title:req.body.title,
        description:req.body.description,
        UserId:req.user.id
    });
    res.json(task);
};

//actualizar tareas 
exports.updateTask=async(req,res)=>{
    const{id}=req.params;
    await Task.update(req.body,{
        where:{id}
    });
    res.json({mensaje:'Tarea actualizada'});
};

//eliminar tareas
exports.deleteTask=async(req,res)=>{
    const{id}=req.params;
    await Task.destroy({
        where:{id}
    });
    res.json({mensaje:'Tarea eliminada'});
};