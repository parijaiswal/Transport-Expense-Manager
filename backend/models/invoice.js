const mongoose = require('mongoose');
const invoiceSchema = new mongoose.Schema({
    amount: {
        type: Number,
        required: true,
        min : [1,"Value should be geater than 0"],
    },
    date: {
        type: Date,
        required: true,
    },
    clientGSTNumber:{
        type: String,
    },
    companyGSTNumber:{
        type: String,
        required: true,
    },
    status:{
        type: String,
        enum: ['issued','pending'],
        default: 'pending',
    },
    tripId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Trip',
        required: true,
    },
});

const Invoice = mongoose.model('Invoice',invoiceSchema);
module.exports = Invoice;