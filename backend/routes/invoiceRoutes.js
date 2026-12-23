const express = require('express');
const router = express.Router();
const {getInvoice,createInvoice,updateInvoice,deleteInvoice} = require('../controllers/invoiceController');

router.route('/').get(getInvoice);
router.route('/').post(createInvoice);
router.route('/:id').put(updateInvoice);
router.route('/:id').delete(deleteInvoice);

module.exports = router;