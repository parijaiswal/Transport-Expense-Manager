const mongoose = require('mongoose');
const truckSchema = new mongoose.Schema({
    capacity:{
        type: Number,
        required: true,
    },
    capacityUnit:{
        type: String,
        required: true,
    },
    model:{
        type: String,
        required: true,
    },
    type:{
        type: String,
        required: true,
        enum: ["trailer", "truck", "container"],
    },
    FuelTankCapacity:{
        type: Number,
        required: true,
    },
    truckNumber:{
        type: String,
        required: true,
        unique: true,
    }
});

const Truck = mongoose.model('Truck',truckSchema);
module.exports = Truck;