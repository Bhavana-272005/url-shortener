import { Router } from "express";
import { generateShortUrl } from "../controllers/url.js";

const urlRouter = Router();

urlRouter.post("/shorten", generateShortUrl) ;
//urlRouter.get("/:shortId", redirectToUrl);

export default urlRouter;