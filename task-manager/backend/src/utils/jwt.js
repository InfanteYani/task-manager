const jwt = require(jsonwebtoken);

//
const generarToken=(user)=>{
    return jwt.sing(
        {
            id:user.id,//payload(datos dentro del token)
        },
        "secreto", //clave secreta
        {
            experesIn:'1h' //duracion del token
        }
    )
}
module.exports = generarToken;