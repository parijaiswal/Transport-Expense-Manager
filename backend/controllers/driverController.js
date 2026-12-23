const Driver = require('../models/driver');
const getDriver  = async(req,res,next)=>{
     try{
            console.log("GET DRIVER ROUTE HIT");
            const data = await Driver.find();
            console.log("data fetched scuccessfully");
            res.status(200).json(data);
        }
        catch(err){
            next(err);
        }

};

const getDriverById = async(req,res,next)=>{
    try{
        const data = await Driver.findById(req.params.id);
        if(!data){
            return res.status(404).json({error:'Driver not found'});
        }
        console.log("data fetched scuccessfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
};

const createDriver = async(req,res,next)=>{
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
};

const updateDriver = async(req,res,next)=>{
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
};

const deleteDriver = async(req,res,next)=>{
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
};


module.exports = {
    getDriver,
    getDriverById,
    createDriver,
    updateDriver,
    deleteDriver,
};