const mongoose = require('mongoose');
const mongoURL = "mongodb://localhost:27017/dolly_roadlines";
mongoose.connect(mongoURL);
const db = mongoose.connection;
db.on('connected', ()=>{
    console.log('Connected to mongoDB server successfully');
})
db.on('error',(err)=>{
    console.log('Some error in the connection',err);
})
db.on('disconnected',()=>{
    console.log('Disconnected from mongoDB server');
})

module.exports = db;
