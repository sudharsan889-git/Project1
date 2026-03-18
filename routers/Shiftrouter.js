const express = require('express')
const router = express.Router();
const {getShifts,createShift} = require('../Controllers/Shiftcontroller')
const {protect} = require('../Middleware/Authmiddleware');

router.route('/').get(protect,getShifts).post(protect,createShift);

module.exports= router;