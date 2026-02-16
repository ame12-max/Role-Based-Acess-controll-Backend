const jwt = require('jsonwebtoken');

const authVerify = async (req,res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

     if(!token) return res.json({message : 'Acces denaid'})
   try {

    const decoded = jwt.verify(token,process.env.JWT_KEY);
        req.user = decoded; 
    next();
   } catch (error) {
    return res.json({error : error.message})
   }
}

module.exports = authVerify;