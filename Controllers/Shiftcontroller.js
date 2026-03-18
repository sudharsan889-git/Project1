const Shift = require('../Models/Shift')

const getShifts = async(req,res)=>{
    const shifts= await Shift.find({user:req.user.id})
    res.json(shifts);
}
const createShift= async(req,res)=>{
    const {date,type,sleephours,caffeinecups,notes}=req.body

    if(!date || !type || !sleephours){
        res.status(400).json({message:'please fill all fields'})
    }

    const shift = await Shift.create({
        user: req.user.id,
        date,
        type,
        sleephours,
        caffeinecups,
        notes
    })
    res.status(201).json(shift)
}

module.exports={getShifts,createShift}