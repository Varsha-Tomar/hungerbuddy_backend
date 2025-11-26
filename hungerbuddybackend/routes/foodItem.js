var express = require('express');
const upload = require('./multer');
const pool = require('./pool');
var router = express.Router();

/* Submit The Record. */

router.get('/food_category', function (req, res, next) {

    pool.query('select * from foodcategory', function (error, result) {
        if (error) {
            // console.log(error)
            res.status(500).json({ status: false, message: 'Database error....' });
        }
        else {
            // console.log(result);
            // alert(result)
            res.status(200).json({ status: true, message: 'Successfully....', data: result });
        }
    })

})

router.post('/submit_fooditem', upload.single('picture'), function (req, res, next) {
    console.log(req.body)
    try {
        pool.query('insert into fooditems(branchid,categoryid,fooditemname, fooditemtype,ingridients,fullprice,halfprice,status, rating, picture, fooditemtaste, offerprice, createddate, createdtime, userid) values(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            [
                //req.body.fooditemid,
                req.body.branchid,
                req.body.categoryid,
                req.body.fooditemname,
                req.body.fooditemtype,
                req.body.ingridients,
                req.body.fullprice,
                req.body.halfprice,
                req.body.status,
                req.body.rating,
                req.file.filename,
                req.body.fooditemtaste,
                req.body.offerprice,
                req.body.createddate,
                req.body.createdtime,
                req.body.userid,
            ],
            function (error, result) {
                if (error) {
                    // console.log(error);
                    res.status(500).json({ status: false, message: 'Database Error....' });
                }
                else {
                    // console.log(result);
                    res.status(200).json({ status: true, message: 'Food Item Submit Succssfully....' });
                }
            }
        )
    }
    catch (e) {
        // console.log(e);
        res.status(500).json({ status: false, message: 'Critical Error in backend...' });
    }
});

router.get('/fetch_all_foodItems', function (req, res, next) {

    try {
        pool.query('select F.*,(select B.branchname from branch B where B.branchid=F.branchid) as branchname,(select C.categoryname from foodcategory C where C.categoryid=F.categoryid) as categoryname from fooditems F', function (error, result) {
            if (error) {
                // console.log(error);
                res.status(500).json({ status: false, message: 'Database Error....' });
            } 
            else {
                // console.log(result);
                res.status(200).json({ data: result, status: true, message: 'Successfully.....' });
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Critical Database Error....' });
    }
})

router.post('/edit_fooditem', function (req, res, next) {
    try {
        pool.query('update fooditems set fooditemname=?, fooditemtaste=?, fooditemtype=?, halfprice=?, fullprice=?, offerprice=?, ingridients=?, rating=?, status=?, createddate=?, createdtime=?, userid=? where fooditemid=?',
            [
                req.body.fooditemname,
                req.body.fooditemtaste,
                req.body.fooditemtype,
                req.body.halfprice,
                req.body.fullprice,
                req.body.offerprice,
                req.body.ingridients,
                req.body.rating,
                req.body.status, 
                // req.body.fooditemid,
                req.body.createddate,
                req.body.createdtime,
                req.body.userid,
                req.body.fooditemid
            ], function (error, result) {
                if (error) {
                    // console.log(error)
                    res.status(500).json({ status: false, message: 'Database Error Please Contact Bankend Team....' })
                }
                else {
                    res.status(200).json({ status: true, message: 'Category Updated Successfully....' })
                }
            }
        )
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Critical Error Please Contact Bankend Team....' })
    }
})

router.post('/delete_fooditem', function (req, res, next) {
    try {

        pool.query('delete from fooditems where fooditemid=?', [req.body.fooditemid], function (error, result) {
            if (error) {
                console(error)
                res.status(500).json({ status:false, message: 'Database Error....' });
            }
            else {
                // console(result)
                res.status(200).json({ status:true, message: 'Food Item Deleted Successfully.....' });
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Critical Error Please Contact Bankend Team....' });
    }
});

router.post('/edit_picture', upload.single('picture'), function (req, res, next) {
    try {
        pool.query('update fooditems set picture=? where fooditemid=? ', [req.file.filename, req.body.fooditemid], function (error, result) {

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

module.exports = router;
