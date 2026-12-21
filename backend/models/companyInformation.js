const mongoose = require('mongoose');
const companyInfoSchema = mongoose.Schema({
    companyName:{
        type: String,
        required: true,
    },
    companyGSTNumber:{
        type: String,
        required: true,
    },
    companyAddress:{
        type: String,
    },
    phone:{
        type: String,
        required: true,
    }
});

const CompanyInformation = mongoose.model('CompanyInformation',companyInfoSchema);
module.exports = CompanyInformation;