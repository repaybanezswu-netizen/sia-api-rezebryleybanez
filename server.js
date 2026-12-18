//Reze Bryle P. Ybanez
//====IMPORTS====
//require() function to import modules, dependencies, and packages required
//const variables that cannot be modified to assign values.
//config()
require("dotenv").config(); //Gets the data inside the .env file with dotenv module
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000; //extracts values from .env, if fails assigns default value (3000)
const itemRoute = require("./src/routes/itemRoutes");

app.use(cors()); //Access Cors Security
app.use(express.json()); //JSON Format usability


//Status Display and Status Code Response
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        status: "OK",
        message: "SIA Reze Bryle Ybanez Middleware Operational",
        timestamp: new Date().toISOString(),
    });
});

//Access & Use itemRoutes
app.use("/api/items", itemRoute);

//Root Display upon running
app.listen(PORT, () =>
    console.log(`Reze Bryle Ybanez's Server running in Port ${PORT}`),
);




