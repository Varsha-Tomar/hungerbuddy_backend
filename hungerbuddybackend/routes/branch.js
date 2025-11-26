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
        pool.query('select * from branch where emailid=? and password=?', [req.body.emailid, req.body.password], function (error, result) {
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


router.post('/submit_branch', function (req, res, next) {
    console.log(req.body);
    // console.log('ggh');
    try {
        pool.query('insert into branch(branchname, address, latlong, cityid, stateid, emailid, contactNumber, contactperson, userid, createddate, createdtime,password) values(?,?,?,?,?,?,?,?,?,?,?,?)',
            [
                // req.body.branchid,
                req.body.branchname, 
                req.body.address,
                req.body.latlong,
                req.body.cityid,
                req.body.stateid,
                req.body.emailid,
                req.body.contactNumber,
                req.body.contactperson,
                req.body.userid,
                req.body.createddate,
                req.body.createdtime,
                req.body.password
            ], function (error, result) {
                if (error) {
                    console.log(error)
                    res.status(500).json({ status: false, message: 'Database Error Please Contact backend Team....' })
                }
                else { 
                    // console.log(result)
                    res.status(200).json({ status: true, message: 'Category submitted Successfully...' })
                }
            })
    } 
    catch (e) {
        console.log(e);
        res.status(500).json({ status: false, message: "Critical error in database." });
    }
})


// display all branches


router.get('/fetch_all_branch', function (req, res, next) {
    try {
        pool.query('select B.*,(select S.statename from states S where S.stateid=B.stateid) as statename,(select C.cityname from cities C where C.cityid = B.cityid ) as cityname from branch B', function (error, result) {

            if (error) {
                console.log(error)
                res.status(500).json({ status: false, message: 'Database Error Please Contact backend Team....' })
            }
            else {
                // console.log(result)
                res.status(200).json({ data: result, status: true, message: 'Successfully...' })
            }
        })
    }

    catch (e) {
        console.log(e)
        res.status(500).json({ status: false, message: 'Critical Error Please Contact backend Team....' })
    }
});

router.post('/edit_branch', function (req, res, next) {

    try {
        pool.query('update branch set branchname=?, address=?, latlong=?, cityid=?, stateid=?, emailid=?,contactNumber=?,contactperson=?, createddate=?, createdtime=?, userid=? WHERE branchid=?',
            [
                req.body.branchname,
                req.body.address,
                req.body.latlong,
                req.body.cityid,
                req.body.stateid,
                req.body.emailid,
                req.body.contactNumber,
                req.body.contactperson,
                req.body.createddate,
                req.body.createdtime,
                req.body.userid,
                req.body.branchid   // condition
            ], function (error, result) {
                if (error) {
                    console.log(error)
                    res.status(500).json({ status: false, message: 'Database Error Please Contact Bankend Team....' })
                }
                else {
                    res.status(200).json({ status: true, message: 'Category Updated Successfully....' })
                }
            })
    }
    catch (e) {

        res.status(500).json({ status: false, message: 'Critical Error Please Contact Bankend Team....' })
    }
});


router.post('/delete_branch', function (req, res, next) {

    try {
        pool.query('delete from branch where branchid=?', [req.body.branchid], function (error, result) {
            if (error) {
                console.log(error)
                res.status(500).json({ status: false, message: 'Database Error Please Contact Bankend Team....' })
            }
            else {
                res.status(200).json({ status: true, message: 'Category Deleted Successfully....' })
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Critical Error Please Contact Bankend Team....' })
    }
});

module.exports = router;
