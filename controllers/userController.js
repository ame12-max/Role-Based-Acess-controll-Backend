const bycript = require('bcryptjs');
const jwt = require('jsonwebtoken')
const connection = require("../config/dataBase");
const { insertUser,  selectUser, deleteUsers,updateUserInfo, selectAllUsersAdmin } = require("../dbQuiries/quiry");


const userRegister = async (req,res) =>{
    const {name, password,roles} = req.body;
    
     try {
        
        const hashedPassword = await bycript.hash(password,10);
     connection.query(insertUser,[name,hashedPassword,roles] ,() =>{
        console.log("user created")
     })
    res.status(201).json({
        message : 'user registerd succesfully'
    })
     } catch (error) {
        res.status(500).json({
        message : 'server error',
        error:error.message
    })
     }
}

const userLogin = async (req,res) => {
  const {name, password} = req.body;
try {
    const [rows] = await connection.query(selectUser, [name])
   if(rows.length === 0){return res.json({message:'user not found'})}
   const user = rows[0];
   console.log(user)
   const isMatch = await bycript.compare(password,user.password);
   if(!isMatch){return res.json({message:'invalid password'})}
  const token = jwt.sign({id:user.id,role:user.roles,name: user.name},process.env.JWT_KEY, {expiresIn : "15 m"})
  return res.json({token,message:'user logged in', name: user.name})

} catch (error) {
    res.status(500).json({
        message : 'server error',
        error:error.message
    })
} 
};


const deleteUser = async (req,res) =>{
   const userId = req.user.id;

 try {
   await connection.query(deleteUsers,[userId])
    return res.json({message :"user deleted"})
 } catch (error) {
   return res.status(500).json({
        message : 'server error',
        error:error.message
    })
 }
}
const getLogedUser = async (req,res) =>{
  //const {id} = req.params.id;
 try {
   const userId = req.user.id;
  const [rows] = await connection.query("select * from users where id = ?" , [userId])
  return res.json({rows})
 } catch (error) {
  return res.status(500).json({
        message : 'server error',
        error:error.message
    })
 }
}
const updateLogedUser = async (req,res) =>{
  const {name,role} = req.body;
    try {
        if(!name || !role) return res.status(400).json({message:'All filds required'});
     const userId = req.user.id;

   await connection.query(updateUserInfo , [name,role,userId])

  return res.json({message : "user info updated succesfully"})
    } catch (error) {
       res.status(500).json({
        message : 'server error',
        error:error.message
    }) 
    } 
}
const deleteUserAdmin = async (req,res) =>{
  const userId = req.params.id;

 try {
   await connection.query(deleteUsers,[userId])
    return res.json({message :"user deleted"})
 } catch (error) {
   return res.status(500).json({
        message : 'server error',
        error:error.message
    })
 }
}
const getAllUsers = async (req,res) =>{
 try {
  const [rows] = await connection.query(selectAllUsersAdmin);
  console.log(rows)
  return res.status(200).json(rows)
 } catch (error) {
  return res.status(500).json({
        message : 'server error',
        error:error.message
    })
 }
}
module.exports = { userRegister, userLogin, deleteUser,getLogedUser, updateLogedUser ,deleteUserAdmin,getAllUsers};