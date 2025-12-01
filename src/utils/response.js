module.exports = {
    success: (res, data, status = 200) => {
        return res.status(status).json({
            status: "success",
            data,
        });
    },
    errors: (res, message, status = 400) => {
        return res.status(status).json({
            status: "errors",
            message
        })
    }
}