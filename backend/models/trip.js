const mongoose = require('mongoose');
const tripSchema = new mongoose.Schema({
    truckId:{
         type: mongoose.Schema.Types.ObjectId,
         ref: 'Truck',
         required:true,
    },
    clientId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Client',
        required:true,
    },
    driverId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Driver',
        required:true,
    },
    driverPayment:{
        type:Number,
        required:true,
        min: [0, 'Payment must be positive'],
    },
    status:{
       type: String,
       enum: ['pending', 'running', 'completed', 'cancelled'],
       required:true,
    },
    date:{
        type: Date,
        required: true,
    },
    dropOffLocation:{
        type:String,
        required: true,
    },
    pickUpLocation:{
        type:String,
        required: true,
    },
    billAmount:{
        type: Number,
        required: true,
         min: [0, 'Amount must be positive'],
    },
    distanceKm:{
        type: Number,
        required: true,
         min: [1, 'Km should be greater than 0'],
    },

});


const Trip = mongoose.model('Trip',tripSchema);
module.exports = Trip;