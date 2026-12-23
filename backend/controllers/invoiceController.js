const CompanyInformation = require('../models/companyInformation');
const Trip = require('../models/trip');
const Invoice = require('../models/invoice');

const getInvoice = async(req,res,next) => {
    try{
        const data = await Invoice.find();
        console.log("Data fetched successfully");
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
};

const getInvoiceById = async(req,res,next) =>{
    try{
        const data = await Invoice.findById(req.params.id);
        if(!data){
            return res.status(404).json({error:'Invoice not found'});
        }
        console.log('Data fetched sucessfully');
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
}


const createInvoice = async(req,res,next) => {
    try{
        const gstNumber = await CompanyInformation.findOne().select('companyGSTNumber -_id');
        if(!gstNumber){
            return res.status(404).json({error: 'Company gstNumber information not found'});
        }
        const tId = req.body.tripId;
        const tripExists = await Trip.exists({_id: tId});
        if(!tripExists){
            return res.status(404).json({error:'Inserted Trip id does not exists'});
        }
        const { amount, date, clientGSTNumber, clientId, status, tripId } = req.body;
        const data = {amount, date, clientGSTNumber, clientId, status, tripId};
        const newInvoice = new Invoice({...data, companyGSTNumber: gstNumber.companyGSTNumber});
        const response = await newInvoice.save();
        console.log("Data saved successfully");
        res.status(201).json(response);
    }
    catch(err){
        next(err);
    }
};

const updateInvoice = async(req,res,next) => {
    try{
        const invoiceId = req.params.id;
        const tripId = req.body.tripId;
        const tripExists = tripId !== undefined ? await Trip.exists({ _id: tripId}):true;
        if(!tripExists){
            return res.status(404).json({error:'Inserted Trip id does not exists'});
        }
        const gstNumber = req.body.companyGSTNumber;
        if(gstNumber !== undefined){
            return res.status(422).json({error:'GST Number can not be updated'});
        }
        const newData = req.body;
        const response = await Invoice.findByIdAndUpdate(invoiceId,newData,{
            returnDocument: 'after',
            runValidators: true,
        });
        if(!response){
            return res.status(404).json({error:'Invoice not found'});
        }
        console.log("Data updated successfully");
        res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
};

const deleteInvoice = async(req,res,next) => {
    try{
        const invoiceId = req.params.id;
        const response = await Invoice.findByIdAndDelete(invoiceId);
        if(!response){
            return res.status(404).json({error:'Invoice not found'});
        }
        console.log("Data deleted successfully");
        res.status(200).json(response);
    }
    catch(err){
        next(err);
    }
};


module.exports = {
    getInvoice,
    getInvoiceById,
    createInvoice,
    updateInvoice,
    deleteInvoice,
}
