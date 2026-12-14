const mongoose = require('mongoose');
const clientSchema = new mongoose.Schema({
    phoneNumber:{
        type: String,
        required: true
    },
    gstNumber:{
        type: String,
        required: true,
        unique: true,
    },
    clientName:{
        type: String,
        required: true,
    }
});
const Client = mongoose.model('Client',clientSchema);
module.exports = Client;