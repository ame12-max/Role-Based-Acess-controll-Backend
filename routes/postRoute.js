const express = require('express'); 
const authVerify = require('../midlware/authMidlware')
const checkRole = require('../midlware/checkRole');
const {createPost,getAllPosts, getOnePost,updatePost, deletePosts, deletePostsAdmin} = require('../controllers/postController');

const router = express.Router();
router.post('/posts',authVerify,createPost)
router.get('/posts',authVerify,getAllPosts)
router.get('/posts/:id',authVerify,getOnePost)
router.put('/posts/:id',authVerify,updatePost)
router.delete('/posts/:id',authVerify,deletePosts)
router.delete('/admin/posts/:id',authVerify, checkRole(['admin']),deletePostsAdmin)

module.exports = router;