import User from "../models/index.js"

class createUserService {
    async createUser (data) {
        const existing = await User.findOne({
            where:{email:data.email}
        });
        if(existing) throw new Error ("Email already exists");

        return await User.create(data);
    }
    async getUsers(){
        return await User.findAll();
    }

async getUserById(id) {
    const user = await User.findByPk(id);
    if(!user) throw new Error("User not found");
    return user;
}

async updateUser(id, updateData){
    const user = await User.findByPk(id);
    if(!user) throw new Error("User Not found");

    await user.update(updateData);
    return user;
}

async deleteUser(id){
    const deleted = await User.destroy({
        where:{ userId:id}
    });
    if(!deleted) throw new Error("user not found");
    return true;
}

} 
export default new createUserService();