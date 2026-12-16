const express = require('express');
const driverRoutes = require('./routes/driverRoutes.js');
const truckRoutes = require('./routes/truckRoutes.js');
const clientRoutes = require('./routes/clientRoutes.js');
const tripRoutes = require('./routes/tripRoutes.js');
const app = express();
const db = require('./db.js');
app.use(express.json());
const errorHandler = (err,req,res,next)=>{
    console.log(`[${new Date().toLocaleDateString()}] Request Made to : ${req.originalUrl}`);
    console.log(err.message);
     res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
}
app.use(errorHandler);
app.use('/driver',driverRoutes);
app.use('/truck',truckRoutes);
app.use('/client',clientRoutes);
app.use('/trip',tripRoutes);

app.get('/',(req,res)=>{
    res.json({mess:'Welcome to my first api'});
});

app.listen(3000,()=>{
    console.log("Server running on the port 3000")
});