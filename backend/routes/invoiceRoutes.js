const express = require('express');
const Invoice = require('../models/invoice');
const routes = express.Router();
routes.get('/',async(req,res,next)=>{
    try{
        const data = await Invoice.find();
        console.log("Data fetched successfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
});

routes.delete('/:id',async(req,res,next)=>{
    try{
        const invoiceId = req.params.id;
        const response = await Invoice.findByIdAndDelete(invoiceId);
        if(!response){
            return res.status(404).json(response);
        }
        console.log("Data deleted successfully");
        res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
})

module.exports = routes;