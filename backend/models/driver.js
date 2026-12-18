const mongoose = require('mongoose');
const driverSchema = new mongoose.Schema({
    driverName:{
        type: String,
        required: true,
    },
    phoneNumber:{
        type: String,
        required: true,
    },
    salary:{
        type: Number,
        required: true,
    },
    DOB:{
        type: Date,
        required: true,
    },
});
const Driver = mongoose.model('Driver',driverSchema);
module.exports = Driver;