var express = require("express"); 
var cors = require("cors");

var app = express();

// Allow requests from the front-end
app.use(cors());

// Lessons data
var lessons = [
    {
        id: 1001,
        subject: "Maths",
        location: "Hendon",
        price: 50,
        availability: 5,
        alt: "Maths lesson"
    },
    {
        id: 1002,
        subject: "Physics",
        location: "Brent Cross",
        price: 45,
        availability: 5,
        alt: "Physics lesson"
    },
    {
        id: 1003,
        subject: "Chemistry",
        location: "Colindale",
        price: 55,
        availability: 5,
        alt: "Chemistry lesson"
    }
];

// Return lessons as JSON
app.get("/", function(request, response) {
    response.json(lessons);
});

// Start server
app.listen(3000, function() {
    console.log("App started on port 3000");
});
