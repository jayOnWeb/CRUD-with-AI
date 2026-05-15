const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/notesDB");
        console.log("mongodb connectd...");
    } catch (error) {
        console.log("connection failed...");
        console.log(error);
    }
};

module.exports = connectDB;