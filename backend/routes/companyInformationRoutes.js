const express = require('express');
const router = express.Router();
const CompanyInformation = require('../models/companyInformation');

router.get('/',async(req,res,next)=>{
    try{
        const data = await CompanyInformation.find();
        console.log("Data fetched successfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
});

router.post('/',async(req,res,next)=>{
    try{
        const existingInfo = await CompanyInformation.exists({});
        if(existingInfo){
             return res.status(409).json({error: 'Company information already exists' });
        }
        const data = req.body;
        const newInfo = new CompanyInformation(data);
        const response = await newInfo.save();
        console.log("Data saved successfully");
        res.status(201).json(response);

    }
    catch(err){
        next(err);
    }
});

router.put('/:id',async(req,res,next)=>{
    try{
        const companyInfoId = req.params.id;
        const newData = req.body;
        const response = await CompanyInformation.findByIdAndUpdate(companyInfoId,newData,
            {
                returnDocument: 'after',
                runValidators: true,
            }
        );
        if(!response){
           return res.status(404).json({error:'Company Information not found'});
        }
        console.log("Data updated successfully");
        res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
});

router.delete('/:id',async(req,res,next)=>{
    try{
        const companyInfoId = req.params.id;
        const response = await CompanyInformation.findByIdAndDelete(companyInfoId);
        if(!response){
            return res.status(404).json({error:'Company Information not found'});
        }
        console.log("Data deleted successfully");
        res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
})


module.exports = router; 