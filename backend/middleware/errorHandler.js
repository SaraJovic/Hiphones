const errorHandler=(error,req,res,next)=>{
    const statusCode=res.statusCode===200 ? 500 : res.statusCode;

    res.status(statusCode);

    res.json({
        message:error.message,
        stacl:process.env.NODE_ENV==="production" ? null : error.stack
    });
};

export default errorHandler;