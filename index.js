const express = require('express')

// data
const data = require("./MOCK_DATA.json")

const app = express();
const PORT = 3000;


//  routeees 

app.get("/users", (req, res) =>{
    return res.json(data)
})

app.listen(PORT, () => console.log(`server stated at PORT:${PORT}`))