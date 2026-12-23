const express = require('express');
const router = express.Router();
const {getExpense,getExpenseById,createExpense,updateExpense,deleteExpense} = require('../controllers/expenseController');

router.route('/').get(getExpense);
router.route('/').post(createExpense);
router.route('/:id').get(getExpenseById);
router.route('/:id').put(updateExpense);
router.route('/:id').delete(deleteExpense);

module.exports = router;