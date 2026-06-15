const validate = (req, res, next) =>{
    const {longUrl} = req.body;

    if (!longUrl){
        return res.status(400).json({error: 'URL is required', example: {longUrl: 'https://google.com'}});
    }

    if(typeof longUrl !== 'string'){
        return res.status(400).json({error: 'longUrl must be string'});
    }

    try{
        const url = new URL(longUrl);

        if (!['http:', 'https:'].includes(url.protocol)){
            return res.status(400).json({error: 'Only http and https URls are allowed'});
        }

        next();
    }
    catch(err){
        return res.status(400).json({error: 'Invalid URL format'});
    }
};

module.exports = validate;