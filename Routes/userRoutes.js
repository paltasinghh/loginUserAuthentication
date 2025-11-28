import express from 'express'
import { createUser, getUserById,getUsers,updateUser,deleteUser } from "../Controller/userController.js"
import { loginUser, logoutUser } from '../Controller/authController.js';
import { checkAuth } from '../middlewares/checkAuth.js';
const router = express.Router();

router.post("/users",createUser);
router.get("/users",getUsers);
router.get("/users/:id",getUserById);
router.put("/users/:id",updateUser);
router.delete("/users/:id",deleteUser);

router.post("/login",loginUser);
router.post("/logout",checkAuth,logoutUser);

export default router;
