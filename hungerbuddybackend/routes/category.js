var express = require('express');
var router = express.Router();
var upload = require('./multer')
var pool = require('./pool')
var verifyToken = require('./authMiddleware');

/* GET home page. */
router.post('/submit_category', upload.single('categoryicon'), function (req, res, next) {
    try {
        pool.query('insert into foodcategory(branchid, categoryname, categoryicon, createddate, createdtime, userid) values(?,?,?,?,?,?)', [req.body.branchid, req.body.categoryname, req.file.filename, req.body.createddate, req.body.createdtime, req.body.userid], function (error, result) {

            if (error) {
                console.log(error)
                res.status(500).json({ status: false, message: 'Database Error Please Contact backend Team....' })
            }
            else {
                console.log(result)
                res.status(200).json({ status: true, message: 'Category submitted Successfully...' })
            }
        })
    }

    catch (e) {
        console.log(e)
        res.status(500).json({ status: false, message: 'Critical Error Please Contact backend Team....' })
    }
});


router.get('/fetch_all_category',verifyToken ,function (req, res, next) {
    try {
        pool.query('select * from foodcategory', function (error, result) {

            if (error) {
                console.log(error)
                res.status(500).json({ status: false, message: 'Database Error Please Contact backend Team....' })
            }
            else {
                console.log(result)
                res.status(200).json({ data: result, status: true, message: 'Successfully...' })
            }
        })
    }

    catch (e) {
        console.log(e)
        res.status(500).json({ status: false, message: 'Critical Error Please Contact backend Team....' })
    }
});

// edit category method
router.post('/edit_category', function (req, res, next) {

    try {
        pool.query('update foodcategory set categoryname=?,createddate=?,createdtime=?,userid=? where categoryid=?',
            [req.body.categoryname, req.body.createddate, req.body.createdtime, req.body.userid, req.body.categoryid], function (error, result) {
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

// delete category router
router.post('/delete_category', function (req, res, next) {

    try {
        pool.query('delete from foodcategory where categoryid=?', [req.body.categoryid], function (error, result) {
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

// edit picture router

router.post('/edit_picture', upload.single('categoryicon'), function (req, res, next) {
    try {
        pool.query('update foodcategory set categoryicon=?,createddate=?,createdtime=?,userid=? where categoryid=? ', [req.file.filename, req.body.createddate, req.body.createdtime, req.body.userid, req.body.categoryid], function (error, result) {

            if (error) {
                console.log(error)
                res.status(500).json({ status: false, message: 'Database Error Please Contact backend Team....' })
            }
            else {
                console.log(result)
                res.status(200).json({ status: true, message: 'Picture Updated Successfully...' })
            }
        })
    }

    catch (e) {
        console.log(e)
        res.status(500).json({ status: false, message: 'Critical Error Please Contact backend Team....' })
    }
});



/*


router.post('/submit_branch', function (req, res, next) {
    console.log('ygvuytyg')
    try {
        pool.query(
            `INSERT INTO branch 
   (branchname, address, latlong, city, state, emailid, contactNumber, contactperson, userid, createddate, createdtime) 
   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                req.body.branchname,
                req.body.address,
                req.body.latlong,
                req.body.city,
                req.body.state,
                req.body.emailid,
                req.body.contactNumber,
                req.body.contactperson,
                req.body.userid,
                req.body.createddate,
                req.body.createdtime  // ✅ corrected spelling
            ],

            function (error, result) {
                if (error) {
                    console.log(error)
                    res.status(500).json({ status: false, message: 'Database Error Please Contact backend Team....' })
                }
                else {
                    console.log(result)
                    res.status(200).json({ status: true, message: 'Category submitted Successfully...' })
                }
            })
    }
    catch (e) {
        console.log(e);
        res.status(500).json({ status: false, message: "Critical error in database." });
    }
});


// display all branches


router.get('/fetch_all_branch', function (req, res, next) {
    try {
        pool.query('select * from branch', function (error, result) {

            if (error) {
                console.log(error)
                res.status(500).json({ status: false, message: 'Database Error Please Contact backend Team....' })
            }
            else {
                console.log(result)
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
        pool.query('update branch set branchname=?, address=?, latlong=?, city=?, state=?, emailid=?,contactNumber=?,contactperson=?, createddate=?, createdtime=?, userid=? WHERE branchid=?',
            [
                req.body.branchname,
                req.body.address,
                req.body.latlong,
                req.body.city,
                req.body.state,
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

*/

module.exports = router;







