const express = require('express')

// data
const data = require("./MOCK_DATA.json")

const app = express();
const port = process.env.PORT || 3000;


//  routeees 

app.get("/users", (req, res) =>{
    return res.json(data)
})

server.get('/', (req, res) => {
    res.json('Welcome to User')
})


app.listen(port, ()=> console.log(`server stated at PORT:${port}`))