const mongoose = require('mongoose');
const DriverDocumentSchema = new mongoose.Schema({
    driverId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Driver',
        required: true,
    },
    licenseImage:{
        type: String,
        required: true,
    },
    driverImage:{
        type: String,
        required: true,
    },
    panCardImage:{
        type: String,
    }
});

const DriverDocument = mongoose.model('DriverDocument',DriverDocumentSchema);
module.exports = DriverDocument;