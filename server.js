var express = require("express");
var cors = require("cors");
var path = require("path");

var app = express();
const port = process.env.PORT || 3000;

require("dotenv").config({ path: "./config.env" });

const { MongoClient, ObjectId } = require("mongodb");

// MongoDB connection
const uri = process.env.MONGODB_PREFIX +
    process.env.MONGODB_USERNAME + ":" +
    process.env.MONGODB_PASSWORD +
    process.env.MONGODB_URL;

const client = new MongoClient(uri);
const db = client.db("FullStack");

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

// GET /lessons
// Retrieve lessons data from MongoDB
app.get("/lessons", async function(request, response) {
    try {
        let collection = db.collection("Lessons");

        let results = await collection.find({}).toArray();

        response.send(results);

    } catch (error) {
        console.log("Error retrieving lessons:", error);

        response.status(500).json({
            message: "Error retrieving lessons"
        });
    }
});

//Put /update
app.put("/lessons/:_id", async function(request, response) { 
 
    var body = request.body; 
    let collection = await db.collection("Lessons"); 
    let tempid = request.params._id; 
     
    const query = { _id: new ObjectId(tempid) }; 
    const updates = { 
      $set: request.body 
    }; 
    result = await collection.updateOne(query, updates); 
    response.send(result); 
    console.log(result); 
});

// POST /Receive and save new order information in MongoDB
app.post("/orders", async function(request, response) {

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

    try {

        // Select the Orders collection
        let collection = db.collection("Orders");

        // Insert the order into MongoDB
        let result = await collection.insertOne(order);

        console.log("New order saved successfully!");

        console.log("Customer name: " + order.name);
        console.log("Telephone number: " + order.telephone);
        console.log("Lesson IDs: " + order.lessonIds.join(", "));
        console.log("Number of lessons: " + order.lessonIds.length);

        response.status(201).json({
            message: "Order saved successfully",
            orderId: result.insertedId
        });

    } catch (error) {

        console.log("Error saving order:", error);

        response.status(500).json({
            message: "Error saving order"
        });

    }

});

// Return an error for unrecognised requests
app.use(function(request, response) {
    response.status(404).json({
        message: "404 - Resource not found"
    });
});

// Start server after connecting to MongoDB
async function startServer() {
    try {
        await client.connect();

        console.log("You successfully connected to MongoDB!");

       app.listen(port, function() {
    console.log("App started on port " + port);
});

    } catch (error) {
        console.error("MongoDB connection failed:", error);
    }
}

startServer();


