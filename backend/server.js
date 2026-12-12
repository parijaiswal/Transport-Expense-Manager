const express = require('express');
const driverRoutes = require('./routes/driverRoutes.js');
const truckRoutes = require('./routes/truckRoutes.js');
const app = express();
const db = require('./db.js');
app.use(express.json());
app.use('/driver',driverRoutes);
app.use('/truck',truckRoutes);
app.listen(3000,()=>{
    console.log("Server running on the port 3000")
});