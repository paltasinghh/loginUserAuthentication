import bcrypt from 'bcrypt'
import { DataTypes } from 'sequelize'
import sequelize from '../config/db.js'
// import sequelize from '../config/db'
// import { combineTableNames } from 'sequelize/lib/utils'
// import { Hooks } from 'sequelize/lib/hooks'

const User =  sequelize.define(
    "users",{
        userId:{
           type:DataTypes.INTEGER,
           autoIncrement:true,
           primaryKey:true,
        },
        Name:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        email:{
            type:DataTypes.STRING,
            validate:{
                isEmail:true
            },
            allowNull:false
        },
        password:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        status:{
            type:DataTypes.ENUM("active","inactive","pending"),
            allowNull:true,
            defaultValue:"pending",
        }
    },
    {
    timestamps:false,
    tableName:"users",
    hooks:{
        beforeCreate:async(user)=>{
            if(user.changed("password")){
                user.password = await bcrypt.hash(user.password,10);
            }
        },
        beforeUpdate:async(user)=>{
            if(user.changed("password")){
                user.password = await bcrypt.hash(user.password,10)
            }
        },
    }
}
)

export default User;