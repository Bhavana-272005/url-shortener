import express from "express";
import "dotenv/config";
import connectToDB from  "./config/db.js";
import urlRouter from "./routes/url.js"; 
import { redirectToUrl } from "./controllers/url.js";


const app = express();
const PORT = process.env.PORT || 5000; 

//CONNECT TO DB
connectToDB();

app.use(express.json());

//API ROUTES


app.use("/api/url", urlRouter);
app.get("/:shortId",redirectToUrl);

app.listen(PORT, () => console.log("Server started at port " + PORT));



