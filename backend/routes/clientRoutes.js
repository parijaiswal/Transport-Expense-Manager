const express = require('express');
const router = express.Router();
const Client = require('../models/client.js');
const {getClient,createClient,updateClient,deleteClient} = require('../controllers/clientController.js');

router.route('/').get(getClient);
router.route('/').post(createClient);
router.route('/:id').put(updateClient);
router.route('/:id').delete(deleteClient);

module.exports = router;