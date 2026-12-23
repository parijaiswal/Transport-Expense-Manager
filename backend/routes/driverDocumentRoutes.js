const express = require('express');
const {getDriverDocument,createDriverDocument,updateDriverDocument,deleteDriverDocument} = require('../controllers/driverDocumentController');
const router = express.Router();

router.route('/').get(getDriverDocument)
router.route('/').post(createDriverDocument)
router.route('/:id').put(updateDriverDocument);
router.route('/:id').delete(deleteDriverDocument);

module.exports = router;