var express = require('express');
var router = express.Router();
var upload = require('./multer');
var pool = require('./pool');
var dotenv = require("dotenv");
var jsonwebtoken = require('jsonwebtoken')
dotenv.config();

// submit branch name according to order
// console.log('hhdfh');
router.post('/chk_branch_login', function (req, res, next) {
    console.log(req.body);
    
    try {
        pool.query('select * from admins where emailid=? and password=?', [req.body.emailid, req.body.password], function (error, result) {
            if (error) {
                console.log(error);
                res.status(500).json({ status: false, message: 'Database Error Check Backend...' });
            }
            else {
                if (result.length == 1) {
                    var sk = process.env.JWT_KEY
                    var token = jsonwebtoken.sign({ branch_admin: result[0] }, sk, { expiresIn: '1h' })
                    res.status(200).json({ token, status: true, data: result[0], message: 'Login Successfully..' });
                }
                else
                    res.status(200).json({ status: true,data: result[0], message: 'Invalid emailid/password' })
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Invailid emaild/password' });
    }
})


module.exports = router;