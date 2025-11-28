import createUserService from "../Service/userService.js"

export const createUser = async (req,res) =>{
    try{
        const user = await createUserService.createUser(req.body);
        res.status(201).json({message:"User Create", user})

    } catch (err){
        res.status(400).json({
            error:err.message
        })
    }
};

export const getUserById = async(req,res) =>{
    try{
        const user = await createUserService.getUserById(req.params.id);
        res.json(user);
    } catch (err){
        res.status(400).json({
            error:err.message
        })
    }
}

export const getUsers = async (req,res)=>{
    try{
    const user = await createUserService.getUsers();
    res.json(user);
    } catch(err){
        res.status(400).json({
            error:err.message
        })
    }
}

export const updateUser = async(req,res)=>{
    try{
        const user = await createUserService.updateUser(req.params.id,req.body);
        res.json({message:"update",user})
    } catch (err){
        res.status(400).json({
            error:err.message
        })
    }
}

export const deleteUser = async (req,res)=>{
    try{
        const user = await createUserService.deleteUser(req.params.id);
        res.json({
            message:"User delete"
        })
    } catch(err){
        res.status(400).json({
            Error:err.message
        })
    }
}