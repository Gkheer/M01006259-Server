var express = require("express");
var cors = require("cors");
var path = require("path");

var app = express();

// Logger middleware: log every incoming request
app.use(function(request, response, next) {
    console.log(request.method + " " + request.url);
    next();
});

// Allow requests from the front-end
app.use(cors());

// Allow the server to receive JSON data
app.use(express.json());

// Static file middleware: serve lesson images
app.use("/images", express.static(path.join(__dirname, "images")));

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
    }
];

// GET /lessons
// Return lessons data as JSON
app.get("/lessons", function(request, response) {
    response.json(lessons);
});

// POST /orders
// Receive and display new order information
app.post("/orders", function(request, response) {

    var order = request.body;

    // Check that the order information is valid
    if (!order ||
        typeof order.name !== "string" ||
        typeof order.telephone !== "string" ||
        !Array.isArray(order.lessonIds)) {

        return response.status(400).json({
            message: "Invalid order data"
        });
    }

    console.log("New order received:");
    console.log("Customer name: " + order.name);
    console.log("Telephone number: " + order.telephone);
    console.log("Lesson IDs: " + order.lessonIds.join(", "));
    console.log("Number of lessons: " + order.lessonIds.length);

    response.status(201).json({
        message: "Order received successfully"
    });

});

// Return an error for unrecognised requests
app.use(function(request, response) {
    response.status(404).json({
        message: "404 - Resource not found"
    });
});

// Start server
app.listen(3000, function() {
    console.log("App started on port 3000");
});
