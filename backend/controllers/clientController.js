const Client = require('../models/client');

const getClient = async(req,res,next)=>{
     try{
        console.log("Writing it for testing purpose");
        const data = await Client.find();
        console.log("data fetched scuccessfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
};

const getClientById = async(req,res,next) =>{
    try{
        const data = await Client.findById(req.params.id);
        if(!data){
            return res.status(404).json({error:'Client not found'});
        }
        console.log("data fetched scuccessfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
}

const createClient = async(req,res,next)=>{
     try{
        const data = req.body;
        const newClient = new Client(data);
        const response = await newClient.save();
        console.log("data saved successfully");
        res.status(201).json(response);
    }
    catch(err){
       next(err);
    }
};

const updateClient = async(req,res,next)=>{
     try{
        const clientId = req.params.id;
        const newData = req.body;
        const response = await Client.findByIdAndUpdate(clientId,newData,
                { returnDocument: 'after', 
                    runValidators: true }
            );
        if(!response){
            return res.status(404).json({error:'Client not found'});
        }
        console.log("data updated");
        res.status(200).json(response);
    }
    catch(err){
       next(err);
    }
};

const deleteClient = async(req,res,next)=>{
    try{
        const clientId = req.params.id;
        const response = await Client.findByIdAndDelete(clientId);
        if(!response){
            return res.status(404).json({message:'Client not found'});
        }
        console.log("Data deleted successfully");
        res.status(200).json(response);

    }
    catch(err){
        next(err);
    }
};

module.exports = {
    getClient,
    getClientById,
    createClient,
    updateClient,
    deleteClient,
}