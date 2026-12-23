const express = require('express');
const router = express.Router();
const {getTrip,createTrip,updateTrip,deleteTrip} = require('../controllers/tripController');

router.route('/').get(getTrip)
router.route('/').post(createTrip);
router.route('/:id').put(updateTrip);
router.route('/:id').delete(deleteTrip);

module.exports= router;