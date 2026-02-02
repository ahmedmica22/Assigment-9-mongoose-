import { userModel } from "../../DB/Model/user.model.js";


export const userUpdate = async (userId, inputs) => {
  const {email} = inputs ;

  if (email){
    const emailExist = await userModel.findOne({email , _id:{$ne:userId}});
    if (emailExist){
        throw new Error ("Email already registered by another user")
    }
  }
  delete inputs.password;


  const userUpdate = await userModel.findByIdAndUpdate(
    userId,
    inputs,
    { new: true }
  )
  if (!userUpdate ) {
    throw new Error("User not found with this token");
  }
  
  const userObj = userUpdate.toObject();
  delete userObj.password;
  
  return userObj;

  }

  export const deleteUser = async (userId)=>{
    const user =await userModel.findByIdAndDelete(userId);
    
    if(!user){
        throw new Error ("Inavalid user id")
    }
    
    
    return user;

  }

  export const getUser =async (userId)=>{
    const user = await userModel.findById(userId)
    if(!user){
        throw new Error ("Inavalid user id")
    }
    const userObj = user.toObject();
    delete userObj.password;
    return userObj;
  }