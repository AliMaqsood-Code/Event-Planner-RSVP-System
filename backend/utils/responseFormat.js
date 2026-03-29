const sendSuccess = (res, data=null, message='', status=200)=>{
    res.status(status).json({
        success: true,
        message,
        data
    });
};

const sendError = (res, error=null, message='', status=400)=>{
    res.status(status).json({
        success: false,
        message,
        error
    });
};

module.exports = {sendSuccess, sendError};