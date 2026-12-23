const express = require('express');
const router = express.Router();
const Driver = require('../models/driver');
const { getDriver,getDriverById,createDriver,updateDriver,deleteDriver} = require('../controllers/driverController');


router.route('/').get(getDriver);
router.route('/').post(createDriver);
router.route('/:id').get(getDriverById);
router.route('/:id').put(updateDriver);
router.route('/:id').delete(deleteDriver);

module.exports = router;