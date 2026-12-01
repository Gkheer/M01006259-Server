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
        image: "images/maths.jpg",
        alt: "Maths lesson"
    },
    {
        id: 1002,
        subject: "Physics",
        location: "Brent Cross",
        price: 45,
        availability: 5,
        image: "images/physics.jpg",
        alt: "Physics lesson"
    },
    {
        id: 1003,
        subject: "Chemistry",
        location: "Colindale",
        price: 55,
        availability: 5,
        image: "images/chemistry.jpg",
        alt: "Chemistry lesson"
    },
    {
        id: 1004,
        subject: "Computer",
        location: "Hendon",
        price: 50,
        availability: 5,
        image: "images/comp.jpg",
        alt: "Computer lesson"

    },
    {
        id: 1005,
        subject: "Geography",
        location: "Brent Cross",
        price: 45,
        availability: 5,
        image: "images/geography.jpg",
        alt: "Geography lesson"
    },
    {
        id: 1006,
        subject: "History",
        location: "Colindale",
        price: 50,
        availability: 5,
       image: "images/history.jpg",
        alt: "History lesson"
    },
    {
        id: 1007,
        subject: "Art",
        location: "Hendon",
        price: 50,
        availability: 5,
        image: "images/art.jpg",
        alt: "Art lesson"
    },
    {
        id: 1008,
        subject: "Music",
        location: "Brent Cross",
        price: 45,
        availability: 5,
        image: "images/music.jpg",
        alt: "Music lesson"
    },
    {
        id: 1009,
        subject: "English",
        location: "Colindale",
        price: 55,
        availability: 5,
        image: "images/english.jpg",
        alt: "English lesson"
    },
    {
        id: 1010,
        subject: "Biology",
        location: "Hendon",
        price: 50,
        availability: 5,
        image: "images/biology.jpg",
        alt: "Biology lesson"
    },

];

// Return lessons as JSON
app.get("/", function(request, response) {
    response.json(lessons);
});

// Start server
app.listen(3000, function() {
    console.log("App started on port 3000");
});
