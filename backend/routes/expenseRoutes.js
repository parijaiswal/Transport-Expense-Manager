const express = require('express');
const router = express.Router();
const Expense = require('../models/expense');

router.get('/',async(req,res,next)=>{
    try{
        const data = await Expense.find();
        console.log('Data fetched sucessfully');
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
});


router.delete('/:id',async(req,res,next)=>{
    try{
       const expenseId = req.params.id;
       const response = await Expense.findByIdAndDelete(expenseId);
       if(!response){
        return res.status(404).json({error:'Inserted Expense id does not exists'})
       }
       console.log('Data deleted successfully');
       res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
});


module.exports = router;