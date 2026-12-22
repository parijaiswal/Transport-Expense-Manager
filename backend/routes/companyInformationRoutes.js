const express = require('express');
const router = express.Router();
const CompanyInformation = require('../models/companyInformation');
const {getCompanyInformation,createCompanyInformation,updateCompanyInformation,deleteCompanyInformation} = require('../controllers/companyInformationController');

router.route('/').get(getCompanyInformation);
router.route('/').post(createCompanyInformation);
router.route('/:id').put(updateCompanyInformation);
router.route('/:id').delete(deleteCompanyInformation);


module.exports = router; 