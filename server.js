const express=require('express')
const app = express()
const connectdb=require('./config/connectDB')
const User = require('./model/user')
connectdb()
// insert ONE
const insert = async()=>{
    try{
        const user = new User ({name:"John",age:20,favoriteFood:['pizza']})
        user.save()
    } catch(error){
        console.log(error)
    }
}
// insert()
// insert Many
const insertMany = async ()=>{
    try{
        const result=await User.create([{name:"Jhon1",age:20,favoriteFood:['pizza']},
        {name:"Mary",age:20,favoriteFood:['pizza']},
        {name:"Maria",age:20,favoriteFood:['pizza']}])
        console.log(result)
    } catch(error){
        console.log(error)
    }
}
// insertMany()
// finds all users
const findUser=async()=>{
    try{
        const result = await User.find()
        console.log(result)
    } catch(error){
        console.log(error)
    }
}
// findUser()
const findOneUser=async()=>{
    try{
        const result = await User.findOne({name:"John"})
        console.log(result)
    } catch(error){
        console.log(error)
    }
}
// findOneUser()
// findbyId 
const findbyid=async()=>{
    try {
       const result= await User.findById('694bc7e43f8a49961f00cf99')
       console.log(result)
    } catch (error) {
        console.log(error);
        
    }
}
//findbyid()
const findbyidandupdate=async()=>{
    try {
       const user= await User.findById('694bc7e43f8a49961f00cf99')
           user.favoriteFood.push('Humberger')
             await user.save()
       console.log(user)
    } catch (error) {
        console.log(error);
        
    }
}
//findbyidandupdate()
const findAndupdat=async()=>{
    try {
       const user= await User.findOneAndUpdate({name:"Jhon"},{age:20},{new:true})
           
       console.log(user)
    } catch (error) {
        console.log(error);
        
    }
}
//findAndupdat()
const findbyandremove=async()=>{
    try {
       const user= await User.findOneAndRemove({id:"694bc7e43f8a49961f00cf99"})
           
       console.log(user)
    } catch (error) {
        console.log(error);
        
    }
}
//findbyandremove()


const deleteuser=async()=>{
    try {
       const result= await User.deleteMany({name:"Mary"})
           
       console.log(result)
    } catch (error) {
        console.log(error);
        
    }
}
//deleteuser()

const findandlimitandsort=async()=>{
    try {
       const result= await User.find({favoriteFood:"pizza"}).sort({name:1}).limit(2)
       .select('-age').exec((err,result) => {
        if (err) return handleError(err);
        console.log(result);
      });
           
       console.log(result)
    } catch (error) {
        console.log(error);
        
    }
}
//findandlimitandsort()


app.listen(3000,()=>console.log('serveur is running'));
