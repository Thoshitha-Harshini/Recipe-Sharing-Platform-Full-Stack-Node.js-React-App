const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const recipeRoutes = require("./backend/routes/recipeRoutes");
const userRoutes = require("./backend/routes/userRoutes");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(cors());
// middleware
app.use(express.json());

app.get("/",(req,res)=> res.send("Recipe Sharing Platform API is running"));



// routes
app.use("/api/recipes", recipeRoutes);
app.use("/api/users",userRoutes);

// MongoDB connection
mongoose
.connect(process.env.MONGO_URI,{
  useNewUrlParser:true,
  useUnifiedTopology:true
})
.then(() => console.log("MongoDB connected successfully"))
.catch((error) =>
    console.error("MongoDB connection error:", error.message)
  );

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
