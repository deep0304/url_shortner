const mongoose = require('mongoose');
const Url = require('../model/url');
const { nanoid } = require('nanoid');

async function handleGenerateShortUrl(req,res) {
    /** implement more robust error handling if the shortId already present in the db */
    
    try{


    const body = req.body;
    const shortId = nanoid(8);

    const normalizedUrl = normalizeUrl(body.redirectUrl);

    

    if (!body.redirectUrl) {
        return res.status(400).json({msg: "Redirect URL is required"})
    }
    const existingUrl = await Url.findOne({redirectUrl: normalizedUrl});
    if (existingUrl) {
     return res.status(200).json({msg: "Short URL already exists", shortUrl: `${req.protocol}://${req.headers.host}/url/${existingUrl.shortId}`})
    }
    console.log(req.user._id);
    const result = await Url.create({
        redirectUrl: normalizeUrl(body.redirectUrl),
        shortId: shortId,
        visitHistory: [],
        createdBy: req.user._id
    })
    if (result) {
        return res.render('home', {shortId: shortId})
        // return res.status(200).json({msg: "Short URL generated successfully", shortUrl: `${req.protocol}://${req.headers.host}/url/${shortId}`})
    }
    else{
        return res.status(500).json({msg: "Failed to generate short URL"})
    }}

    catch(err){
        return res.status(500).json({msg:"We couldnt made your request at the moment"})
    }

}

const handleGetUrl = async(req,res) => {
    try{
        const shortId = req.params.id;
        const ip = req.ip || '';
        if(!shortId) {
            return res.status(400).json({msg: "Short ID is required"})
        }
        const url  = await Url.findOneAndUpdate({shortId: shortId},{
            $push:{
                visitHistory: {timeStamp: Date.now()},
                ip: ip
            }
        },{returnDocument: true});
        console.log(url.redirectUrl);
        return res.redirect(url.redirectUrl);
    }catch(err) {
        return res.status(500).json({msg:"We couldnt made your request at the moment"})
    }
}

function normalizeUrl(url) {
    return /^https?:\/\//i.test(url) ? url : `http://${url}`;
}

const handleAnalytics = async(req, res) => {
    try{
        const shortId = req.params.id;
        if (!shortId) {
            return res.status(400).json({msg: 'shortId is required'});
        }
        const url = await Url.findOne({shortId});
        if (!url) {
            return res.status(404).json({msg: 'Short Url not found'});

        }
        const numberOfVisits = url.visitHistory.length;
        return  res.status(200).json({msg: {Visits: numberOfVisits, visitHistory: url.visitHistory}});

    }catch(err){
        return res.status(500).json({msg:"We couldnt made your request at the moment"})
    }

}
module.exports = { handleGenerateShortUrl , handleGetUrl, handleAnalytics };