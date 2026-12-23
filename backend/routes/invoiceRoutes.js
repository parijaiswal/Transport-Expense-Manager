const express = require('express');
const router = express.Router();
const {getInvoice,getInvoiceById,createInvoice,updateInvoice,deleteInvoice} = require('../controllers/invoiceController');

router.route('/').get(getInvoice);
router.route('/').post(createInvoice);
router.route('/:id').get(getInvoiceById);
router.route('/:id').put(updateInvoice);
router.route('/:id').delete(deleteInvoice);

module.exports = router;