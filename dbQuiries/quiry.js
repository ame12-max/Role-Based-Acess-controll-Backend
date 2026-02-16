
const insertUser = "insert into users (name,password,roles) values (?, ?,?) ";
const selectUser = "select * from users where name = ?";
const updateUserInfo = "update users set name = ?,roles = ? where id = ?"
const deleteUsers = "delete from users  where id = ?";
const inserPost = "insert into posts (user_id,title,description) values (?, ?,?)";
const selectAllPosts = "select * from posts where user_id = ?";
const selectOnePost = "select * from posts where user_id = ? AND post_id = ?";
const updatePosts = "update posts set title = ?,description = ? where user_id = ? AND post_id = ?";
const deletePost = "delete from posts where user_id = ? AND post_id = ? "
const deletePostByAdmin = "delete from posts where  post_id = ? ";
const selectAllUsersAdmin = "select * from users"

module.exports = {insertUser,selectUser,deleteUsers,updateUserInfo, inserPost, selectAllPosts,selectOnePost,updatePosts,deletePost,deletePostByAdmin, selectAllUsersAdmin}