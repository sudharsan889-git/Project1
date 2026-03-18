const mongoose = require("mongoose")

const Shiftschema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'
    },
    date:{
        type:Date,
        default:Date.now
    },
    type:{
        type:String,
        enum:['Day','Night','Evening'],
        required:true
    },
    sleephours:{
        type:Number,
        required:true,
        min:0,
        max:24

    },
    caffeinehrs:{
        type:Number,
        default:0
    },
    healthnotes:{
        type:String,
        maxlength:500
    }

},{timestamps:true})

module.exports = mongoose.model("Shift",Shiftschema)