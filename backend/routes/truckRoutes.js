const express = require('express');
const router = express.Router();
const Truck = require('../models/truck');
const {getTruck,getTruckById,createTruck,updateTruck,deleteTruck} = require('../controllers/truckController');

router.route('/').get(getTruck);
router.route('/').post(createTruck);
router.route('/:id').get(getTruckById);
router.route('/:id').put(updateTruck);
router.route('/:id').delete(deleteTruck);

module.exports = router;