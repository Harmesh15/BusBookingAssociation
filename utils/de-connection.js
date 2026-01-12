const Sequelize = require("sequelize");

const sequelize = new Sequelize(
    'busbookingapp',
    'root',
    'harmesh15',{
        host:'localhost',
        dialect:'mysql'
    }
);

   (async ()=>{
     
    try{
         await sequelize.authenticat();
         console.log("connection created");
    }catch(error){
        console.log(error.message);
    }
  })();

  module.exports = sequelize;