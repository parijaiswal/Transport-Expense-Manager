const Expense = require('../models/expense');
const Trip = require('../models/trip');
const Truck = require('../models/truck');
const Driver = require('../models/driver');

const getExpense = async(req,res,next) => {
    try{
        const data = await Expense.find();
        console.log('Data fetched sucessfully');
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
};

const getExpenseById = async(req,res,next) =>{
    try{
        const data =  await Expense.findById(req.params.id);
        if(!data){
            return res.status(404).json({error:'Expense not found'});
        }
        console.log('Data fetched sucessfully');
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
}

const createExpense = async(req,res,next) => {
    try {
        const { truckId, tripId, driverId } = req.body;
        const truckExists = truckId !== undefined ? await Truck.exists({ _id: truckId }) : true;
        const tripExists = tripId !== undefined ? await Trip.exists({ _id: tripId }) : true;
        const driverExists = driverId !== undefined ? await Driver.exists({ _id: driverId }) : true;
        if (!truckExists) {
            return res.status(404).json({ error: 'Truck not found' });
        }
        if (!tripExists) {
            return res.status(404).json({ error: 'Trip not found' });
        }
        if (!driverExists) {
            return res.status(404).json({ error: 'Driver not found' });
        }
        const data = req.body;
        const newExpense = Expense(data);
        const response = await newExpense.save();
        res.status(201).json(response);
    } catch (err) {
        next(err);
    }
};

const updateExpense = async(req,res,next) =>{
    try {
        const expenseId = req.params.id;
        if (req.body.category !== undefined) {
            return res.status(422).json({
                error: 'Expense category cannot be changed'
            });
        }
        const expense = await Expense.findById(expenseId);
        if (!expense) {
            return res.status(404).json({
                error: 'Expense not found'
            });
        }
        const { truckId, tripId, driverId } = req.body;
        const truckExists = truckId !== undefined? await Truck.exists({ _id: truckId }) : true;
        const tripExists = tripId !== undefined ? await Trip.exists({ _id: tripId }) : true;
        const driverExists = driverId !== undefined? await Driver.exists({ _id: driverId }) : true;

        if (!truckExists) {
            return res.status(404).json({ error: 'Truck not found' });
        }
        if (!tripExists) {
            return res.status(404).json({ error: 'Trip not found' });
        }
        if (!driverExists) {
            return res.status(404).json({ error: 'Driver not found' });
        }
        const allowedFields = ['amount','date','description','truckId', 'tripId','driverId','petrolPumpName','challanLocation','garageName','tollPlazaName'];
        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                expense[field] = req.body[field];
            }
        }
        const response = await expense.save();
        res.status(200).json(response);

    } catch (err) {
        next(err);
    }
};

const deleteExpense = async(req,res,next) =>{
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
};

module.exports = {
    getExpense,
    getExpenseById,
    createExpense,
    updateExpense,
    deleteExpense,
}