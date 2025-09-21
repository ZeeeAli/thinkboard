import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

//middleware
app.use(cors());
app.use(express.json()); //it will allow us to get access to req.body
app.use(rateLimiter); //use the rateLimiter middleware for checking rate limits

//our simple custom middleware
// app.use((req, res, next) => {
//   console.log(`Req method is ${req.method} and Req URL is ${req.url}`);
//   next();
// });

app.use("/api/notes", notesRoutes);
//we can write multiple routes here
//app.use("/api/email", emailRoutes)
//app.use("/api/product", productRoutes) etc etc

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("server started on PORT:", PORT);
  });
});
