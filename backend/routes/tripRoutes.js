const express = require('express');
const router = express.Router();
const {getTrip,getTripById,createTrip,updateTrip,deleteTrip} = require('../controllers/tripController');

router.route('/').get(getTrip)
router.route('/').post(createTrip);
router.route('/:id').get(getTripById);
router.route('/:id').put(updateTrip);
router.route('/:id').delete(deleteTrip);

module.exports= router;