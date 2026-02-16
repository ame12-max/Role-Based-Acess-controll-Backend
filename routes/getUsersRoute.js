const express = require('express'); 
const authVerify = require('../midlware/authMidlware')
const checkRole = require('../midlware/checkRole');
const { getLogedUser,updateLogedUser ,deleteUserAdmin,deleteUser, getAllUsers} = require('../controllers/userController');

const router = express.Router();

router.get("/me",authVerify, getLogedUser)
router.put("/me",authVerify, updateLogedUser)
router.delete("/me",authVerify, deleteUser)
router.delete("/:id", authVerify, checkRole(["admin"]), deleteUserAdmin)
router.get("/", authVerify, checkRole(["admin"]), getAllUsers )

module.exports = router;