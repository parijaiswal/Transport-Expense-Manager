const Truck = require('../models/truck');

const getTruck = async(req,res,next)=>{
    try{
            const data = await Truck.find();
            console.log('Data fetched successfully');
            res.status(200).json(data);
        }
        catch(err){
            next(err);
        }
};

const getTruckById = async(req,res,next) =>{
    try{
        const data = await Truck.findById(req.params.id);
        if(!data){
            return res.status(404).json({error:'Truck not found'});
        }
        console.log("data fetched scuccessfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
}

const createTruck = async(req,res,next)=>{
    try{
        const data = req.body;
        const newTruck = new Truck(data);
        const response = await newTruck.save();
        console.log("Data saved successfully");
        res.status(201).json(response);
    }
    catch(err){
        next(err);
    }
};

const updateTruck = async(req,res,next)=>{
     try{
        const truckId = req.params.id;
        const newData = req.body;
        const response = await Truck.findByIdAndUpdate(truckId,newData,
                        { returnDocument: 'after',
                             runValidators: true });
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

const deleteTruck = async(req,res,next)=>{
     try{
        const truckId = req.params.id;
        const response = await Truck.findByIdAndDelete(truckId);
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
    getTruck,
    getTruckById,
    createTruck,
    updateTruck,
    deleteTruck,
}