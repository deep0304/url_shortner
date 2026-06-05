const { getUser } = require("../service/auth")
async function restrictToLoggedInUser(req,res,next) {

    try{
        const userUid = req.cookies?.uuid;
        if (!userUid) {
            return res.redirect("login");
        }
        const user = getUser(userUid);
        if(!user) {
            return res.redirect("login");
        }
        req.user = user;
        next();

    }
    catch(err){
        console.log("error",err)
    }
}
const checkAuth = async(req,res,next) => {
    try{
        const userUuid = req.cookies?.uuid;
        if (!userUuid) {
            
            
        }
        const user = getUser(userUuid);
        req.user = user;
        next();
    }
    catch(err) {
        console.log("error", err)
    }
}
module.exports = { restrictToLoggedInUser, checkAuth }