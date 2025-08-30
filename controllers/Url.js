import { nanoid } from "nanoid";
import UrlModel from "../models/Url.js";

export async function generateShortUrl(req, res){
    try{
    const { originalUrl } = req.body;
    if( !originalUrl )
        return res.status(400).send({ message: "Long URL is required"});
   
    if(isValidUrl(originalUrl)){
        return res.status(400).send({ message: "The URL is not valid"});
     }
     
    const shortId = nanoid(10);

    // Save it in DB
   const dataToSave = new UrlModel({ originalUrl, shortId });
   await dataToSave.save();

   res
   .status(201)
   .send({ shortUrl: `${req.protocol}://${req.get("host")}/${shortId}` });
}catch(error){
    res
    .status(500)
    .send({
    message: "There is some error. Please come back later",
    errString:error.message, 
    });
}
}
export async function redirectToUrl(req, res){
    try{

    const {shortId } = req.params; //req.query
    //IF THE URL DOESNOT HAVE SHORT ID
    if ( !shortId )
      return res.status(400).send({ message: "Short Id is required"});

    //FIND THE ORIGINAL URL
    const url = await UrlModel.findOne({shortId: shortId});

    if(url){
        return res.redirect(url.originalUrl);
    }
    else{
        return res.status(404).send({ message: " No URL FOUND" });
    }
}
catch(error){
    return res.status(500).send({
    message: "There is some error. Please come back later",
    errString:error.message, 
    });
}
}
