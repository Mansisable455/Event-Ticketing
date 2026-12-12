const express = require('express');
const app = express();
const PORT =5000;

app.get("/",(req,res)=> {
    res.send("Event Ticketing API is running")
});
app.get("/api/events",(req,res)=> {
    res.json({status: "ok", time: new Date()});
});

app.listen(PORT, () =>{
    console.log(`Server is running on port http://localhost:${PORT}`);
});