const dotenv = require('dotenv');
dotenv.config();
const express = require("express");
const connectDB = require("./config/db");
const noteRoutes = require("./routes/notesRoutes");
const cors = require("cors");
const aiRoutes = require("./routes/aiRoutes");

const app = express();
console.log("OPENROUTER KEY:", process.env.OPENROUTER_API_KEY);


// connect database

connectDB();

app.use(express.json());
app.use(cors());
app.use("/api/ai", aiRoutes);

app.use('/api/notes' , noteRoutes);

const PORT = 3000;

app.listen(PORT , () => {
    console.log(`Server running on port ${PORT}`);
})