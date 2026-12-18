const mongoose = require('mongoose');
const expenseSchema = new mongoose.Schema({
    category: {
        type: String,
        enum: ['fuel', 'challan', 'salary', 'repair', 'tolltax'],
        required: true
    },

    amount: {
        type: Number,
        min: [1, 'Amount must be positive'],
        required: true
    },

    date: {
        type: Date,
        default: Date.now,
        required: true
    },

    description: {
        type: String,
        trim: true
    },

    truckId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Truck'
    },
    tripId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Trip",
        required: function() {
        return this.category === 'challan';}
    },
    driverId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Driver',
        required: function() {
        return this.category === 'salary';}
        
    },
    petrolPumpName: {
    type: String,
    trim: true,
     required: function() {
        return this.category === 'fuel';}
    },

    challanLocation: {
        type: String,
        trim: true,
        required: function() {
        return this.category === 'challan';}
    },
    garageName: {
        type: String,
        trim: true,
        required: function() {
        return this.category === 'repair';}
    },
    tollPlazaName: {
        type: String,
        trim: true,
        required: function() {
        return this.category === 'tolltax';}
        },
});
const Expense = mongoose.model('Expense', expenseSchema);

module.exports = Expense;
