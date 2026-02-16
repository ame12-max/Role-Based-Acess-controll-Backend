
const connection = require("../config/dataBase");
const { inserPost,selectAllPosts, selectOnePost , updatePosts, deletePost, deletePostByAdmin} = require("../dbQuiries/quiry");

const createPost = async (req,res) =>{
  const {title,description} = req.body;
  if (!title || !description) return res.status(400).json({message:"All fields reqiured"});

  const userId = req.user.id;
  if(!userId) return res.status(401).json({message : 'User Not Authenticated'});
  try {
  const [rows] = await connection.query(inserPost, [userId,title,description]);
  return res.status(201).json(rows)

  } catch (error) {
    res.status(500).json({
        message : 'server error',
        error:error.message
    }) 
  }

}
const getAllPosts = async (req, res) =>{
    try {
      const userId = req.user.id;
      const [rows] = await connection.query(selectAllPosts, [userId])
      res.status(200).json(rows)
    } catch (error) {
         res.status(500).json({
        message : 'server error',
        error:error.message
    }) 
    }
}
const getOnePost = async (req, res) =>{
    try {
      const userId = req.user.id;
      const postId = req.params.id;
      const [row] = await connection.query(selectOnePost, [userId,postId])
      res.status(200).json(row)
    } catch (error) {
         res.status(500).json({
        message : 'server error',
        error:error.message
    }) 
    }
}

const updatePost = async (req,res) =>{
    const {title,description} = req.body;
    if (!title || !description) return res.status(400).json({message:"All fields reqiured"});

  const userId = req.user.id;
  const postId = req.params.id;
  if(!userId) return res.status(401).json({message : 'User Not Authenticated'});
   try {
  const [rows] = await connection.query(updatePosts , [ title,description,userId,postId]);
  return res.status(200).json(rows)

   } catch (error) {
     res.status(500).json({
        message : 'server error',
        error:error.message
    }) 
   }

}
const deletePosts = async (req,res) =>{
    const userId = req.user.id;
    const postId = req.params.id;
  if(!userId) return res.status(401).json({message : 'User Not Authenticated'});
  try {
    const [rows] = await connection.query(deletePost , [userId,postId]);
    return res.status(200).json(rows)

  } catch (error) {
    res.status(500).json({
        message : 'server error',
        error:error.message
    })
  }

}
const deletePostsAdmin = async (req,res) =>{
    const postId = req.params.id;
  try {
    const [rows] = await connection.query(deletePostByAdmin , [postId]);
    return res.status(200).json(rows)

  } catch (error) {
    res.status(500).json({
        message : 'server error',
        error:error.message
    })
  }

}
module.exports = {createPost , getAllPosts, getOnePost,updatePost , deletePosts,deletePostsAdmin};