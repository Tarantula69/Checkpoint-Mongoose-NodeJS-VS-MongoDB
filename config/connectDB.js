const mongoose = require('mongoose')

const connectdb=async()=>{
    try {
        await mongoose.connect('')
    } catch(error){
        console.log(error);
        
    }
}

module.exports = connectdb