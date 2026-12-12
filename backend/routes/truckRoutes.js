const express = require('express');
const router = express.Router();
const Truck = require('../models/truck');
router.get('/',async(req,res)=>{
    try{
        const data = await Truck.find();
        console.log('Data fetched successfully');
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'});
    }
});
router.post('/',async(req,res)=>{
    try{
        const data = req.body;
        const newTruck = new Truck(data);
        const response = await newTruck.save();
        console.log("Data saved successfully");
        res.status(201).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'});
    }
});

router.put('/:id',async(req,res)=>{
    try{
        const truckId = req.params.id;
        const newData = req.body;
        const response = await Truck.findByIdAndUpdate(truckId,newData,
                        { new: true, runValidators: true });
        if(!response){
            return res.status(404).json({error:'Driver not found'});
        }
        console.log("data updated");
        res.status(200).json(response);
    }
    catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal server error'});
    }
});

router.delete('/:id',async(req,res)=>{
    try{
        const truckId = req.params.id;
        const response = Truck.findByIdAndDelete(truckId);
        if(!response){
            return res.status(404).json({message:'Driver not found'});
        }
        console.log("Data deleted successfully");
        res.status(200).json(response);m
    }
    catch(err){
        console.log(err);
        res.status(500).json({error:'Internal server error'});
    }
})

module.exports = router;