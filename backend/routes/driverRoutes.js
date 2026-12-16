const express = require('express');
const router = express.Router();
const Driver = require('../models/driver');
router.get('/',async (req,res,next)=>{
    try{
        console.log("GET DRIVER ROUTE HIT");
        const data = await Driver.find();
        console.log("data fetched scuccessfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
});

router.post('/',async (req,res,next)=>{
    try{
        const data = req.body;
        const newDriver = new Driver(data);
        const response = await newDriver.save();
        console.log("data saved successfully");
        res.status(201).json(response);
    }
    catch(err){
        next(err);
    }
});

router.put('/:id',async(req,res,next)=>{
    try{
        const driverId = req.params.id;
        const newData = req.body;
        const response = await Driver.findByIdAndUpdate(driverId,newData,
                { returnDocument: 'after',
                 runValidators: true }
            );
        if(!response){
            return res.status(404).json({error:'Driver not found'});
        }
        console.log("data updated");
        res.status(200).json(response);
    }
    catch(err){
       next(err);
    }
});

router.delete('/:id',async(req,res,next)=>{
    try{
        const driverId = req.params.id;
        const response = await Driver.findByIdAndDelete(driverId);
        if(!response){
            return res.status(404).json({message:'Driver not found'});
        }
        console.log("Data deleted successfully");
        res.status(200).json(response);

    }
    catch(err){
        next(err);
    }
});

module.exports = router;