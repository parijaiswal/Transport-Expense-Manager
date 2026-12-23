const express = require('express');
const {getDriverDocument,getDriverDocumentById,createDriverDocument,updateDriverDocument,deleteDriverDocument} = require('../controllers/driverDocumentController');
const router = express.Router();

router.route('/').get(getDriverDocument)
router.route('/').post(createDriverDocument)
router.route('/:id').get(getDriverDocumentById);
router.route('/:id').put(updateDriverDocument);
router.route('/:id').delete(deleteDriverDocument);

module.exports = router;