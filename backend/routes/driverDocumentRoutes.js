const express = require('express');
const DriverDocument = require('../models/driver_document');
const Driver = require('../models/driver');
const CompanyInformation = require('../models/companyInformation');
const router = express.Router();
router.get('/',async(req,res,next)=>{
    try{
        const data = await DriverDocument.find();
        console.log("Data fetched successfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
});
router.post('/',async(req,res,next)=>{
    try{
        const driverId = req.body.driverId;
        const driverExists = await Driver.exists({_id:driverId});
        if(!driverExists){
            return res.status(404).json({error:'Inserted Driver id does not exists'});
        }
        const data = req.body;
        const newDriverDocument = new DriverDocument(data);
        const response = await newDriverDocument.save()
        console.log("Data saved successfully");
        res.status(201).json(response);
    }
    catch(err){
        next(err);
    }
});

router.put('/:id',async(req,res,next)=>{
    try{
        const driverdocumentId = req.params.id;
        const driverId = req.body.driverId;
        const driverExists = driverId !== undefined ? await Driver.exists({ _id: driverId}):true;
        if(!driverExists){
            return res.status(404).json({error: 'Inserted Driver id does not exists'});
        }
        const newData = req.body;
        const response = await DriverDocument.findByIdAndUpdate(driverdocumentId,newData,{
            returnDocument: 'after',
            runValidators: true,
        });
        if(!response){
            return res.status(404).json({error:'Inserted DriverDocument id does not exists'});
        }
        console.log('Data updated successfully');
        res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
});

router.delete('/:id',async(req,res,next)=>{
    try{
        const driverdocumentId = req.params.id;
        const response = await DriverDocument.findByIdAndDelete(driverdocumentId);
        if(!response){
            return res.status(404).json({error:'Inserted DriverDocument id does not exists'});
        }
        console.log('Data deleted successfully');
        res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
});

module.exports = router;