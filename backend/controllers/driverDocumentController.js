const DriverDocument = require('../models/driver_document');
const Driver = require('../models/driver');
const getDriverDocument = async(req,res,next) => {
    try{
        const data = await DriverDocument.find();
        console.log("Data fetched successfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
};

const getDriverDocumentById = async(req,res,next) => {
    try{
        const data = await DriverDocument.findById(req.params.id);
        if(!data){
            return res.status(404).json({error:'Driver Document not found'});
        }
        console.log("Data fetched successfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
};
const createDriverDocument = async(req,res,next) =>{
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
};

const updateDriverDocument = async(req,res,next)=>{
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
};

const deleteDriverDocument = async(req,res,next) => {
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
};

module.exports = {
    getDriverDocument,
    getDriverDocumentById,
    createDriverDocument,
    updateDriverDocument,
    deleteDriverDocument,
}