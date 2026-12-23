const { get } = require('mongoose');
const Trip = require('../models/trip');
const Driver = require('../models/driver');
const Client = require('../models/client');
const Truck = require('../models/truck');

const getTrip = async(req,res,next)=>{
     try{
    const data = await Trip.find();
    console.log("Data fetched sucessfully");
    res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
};

const getTripById = async(req,res,next) =>{
    try{
        const data =  await Trip.findById(req.params.id);
        if(!data){
            return res.status(404).json({error:'Trip not found'});
        }
        console.log('Data fetched sucessfully');
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
}


const createTrip = async(req,res,next) => {
     try{
        const refs = {
            driverId:req.body.driverId,
            clientId:req.body.clientId,
            truckId:req.body.truckId,
        };
        const [driverExist,clientExist,truckExist] = await Promise.all([
            Driver.exists({ _id: refs.driverId }),
            Client.exists({ _id: refs.clientId }),
            Truck.exists({ _id: refs.truckId }),
        ]);
        if(!driverExist){
           return res.status(404).json({error:'Inserted DriverId does not exists'});
        }
        if(!clientExist){
            return res.status(404).json({error:'Inserted ClientId does not exists'});
        }
        if(!truckExist){
            return res.status(404).json({error:'Inserted TruckId does not exists'});
        }
        const data = req.body;
        const newTrip = new Trip(data);
        const response = await newTrip.save();
        console.log("Data saved sucessfully");
        res.status(201).json(response);
    }
    catch(err){
        next(err);
    }
};

const updateTrip = async(req,res,next) =>{
    try{
        const tripId = req.params.id;
        const refs = {
            driverId:req.body.driverId,
            clientId:req.body.clientId,
            truckId:req.body.truckId,
        }
        const [driverExist,clientExist,truckExist]= await Promise.all([
            refs.driverId !== undefined ? Driver.exists({ _id: refs.driverId}):true,
            refs.clientId !== undefined ? Client.exists({ _id: refs.clientId}):true,
            refs.truckId !== undefined ? Truck.exists({ _id: refs.truckId}):true,
        ]);
        if(!driverExist){
           return res.status(404).json({error:'Provided DriverId does not exists'});
        }
        if(!clientExist){
            return res.status(404).json({error:'Provided ClientId does not exists'});
        }
        if(!truckExist){
            return res.status(404).json({error:'Provided TruckId does not exists'});
        }
        const newData = req.body;
        const response = await Trip.findByIdAndUpdate(tripId,newData,{
            returnDocument: 'after',
            runValidators: true,
        });
        if(!response){
            return res.status(404).json({error:'Trip not found'});
        }
        console.log("Data updated sucsessfully");
        res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
};

const deleteTrip = async(req,res,next) =>{
    try{
        const tripId = req.params.id;
        const response = await Trip.findByIdAndDelete(tripId);
        if(!response){
            return res.status(404).json({error:'Trip not found'});
        }
        console.log('Data deleted successfully');
        res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
};

module.exports = {
    getTrip,
    getTripById,
    createTrip,
    updateTrip,
    deleteTrip,
}