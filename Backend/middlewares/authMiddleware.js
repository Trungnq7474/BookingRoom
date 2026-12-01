const jwt = require("jsonwebtoken");

const checkLogin = (req, res, next) => {

    const token = req.cookies.token;

    if (!token) {
        return res.json({
            message: "Bạn Chưa Đăng Nhập!"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user_id = decoded.user_id;

        next();
    }

    catch (err) {
        res.json({
            message: "Phiên đăng nhập không hợp lệ!"
        });
    }
};

module.exports = checkLogin;