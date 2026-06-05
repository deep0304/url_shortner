const express = require('express');
const router = express.Router();
const Url = require('../model/url');
const { getUser } = require("../service/auth")


router.get('/',async (req,res) => {
    // const userId = req.user?._id?
    // if(!userId) {
    //     res.render('login');
    // }
    // const uuid = req.cookies?.uuid;

    // if (!req.user || !uuid) {
    //     return res.render("home");
    // }
    
    // let userId = req.user?._id;
    // if (!userId) {
    //      userId = getUser(uuid)._id;

    // }
    const userId = req.user?._id
    const allUrls = await Url.find({ createdBy:userId });
    console.log(allUrls);
    return res.render('home', {allUrls: allUrls});
})
router.get('/signUp', async(req,res) => {
    return res.render('signUp')
})
router.get('/login',(req,res) => {
    res.render('login')
});
module.exports = router;