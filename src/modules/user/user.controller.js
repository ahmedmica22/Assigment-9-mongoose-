import { Router } from "express";
import { auth } from "../../middleWare/auth.middleware.js";
import { userUpdate, deleteUser , getUser } from "../user/user.service.js";
const router = Router();
router.patch("/user", auth, async (req, res, next) => {
  const result = await userUpdate(req.user.userId, req.body);
  return res.status(200).json({ message: "Done update ", result });
});

router.delete("/delete", auth, async (req, res, next) => {
  const result = await deleteUser(req.user.userId);
  return res.status(200).json({ message: "Done delete ", result });
});

router.get("/profile" , auth , async (req , res , next )=>{
    const result = await getUser (req.user.userId);
    return res.status(200).json({message:"Done" , result}); 
})

export default router;
