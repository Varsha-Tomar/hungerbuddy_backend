var express = require('express');
var router = express.Router();
var pool = require('./pool');
var upload = require('./multer');

/* GET home page. */
router.get('/branch_id_fill', function (req, res, next) {
    pool.query('select * from branch', function (error, result) {
        if (error) {
            // console.log(error);
            res.status(500).json({ status: false, message: 'Branch Database error...' });
        }
        else {
            // console.log(result);
            res.status(200).json({ status: true, message: 'Branch Fill Successfully...', data: result });
        }
    })
});

router.post('/submit_record', upload.single('employeepicture'), function (req, res, next) {
    // console.log(req.body)
    try {
        pool.query('INSERT INTO employees(branchid,employeename, dob, gender,emailid,mobileno,department,otherno,currentaddress, currentstate,currentcity, currentpincode, permanentaddress, permanentstate, permanentcity, permanentpincode,employeepicture, createddate, createdtime, userid, aadharno) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            [
                req.body.branchid,
                req.body.employeename,
                req.body.dob,
                req.body.gender,
                req.body.emailid,
                req.body.mobileno,
                req.body.department,
                req.body.otherno,
                req.body.currentaddress,
                req.body.currentstate,
                req.body.currentcity,
                req.body.currentpincode,
                req.body.permanentaddress,
                req.body.permanentstate,
                req.body.permanentcity,
                req.body.permanentpincode,
                req.file.filename,
                req.body.createddate,
                req.body.createdtime,
                req.body.userid,
                req.body.aadharno
            ],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ status: false, message: 'Database Error....' });
                }
                else {
                    // console.log('✅ New Employee ID:',result.insertId);
                    res.status(200).json({ status: true, message: 'Food Item Submit Succssfully....', insertId: result.insertId });
                }
            }
        )
    }
    catch (e) {
        console.log(e);
        res.status(500).json({ status: false, message: 'Critical Error in backend...' });
    }
});

router.post('/make_wallet', function (req, res, next) {
    console.log(req.body);
    try {
        pool.query('insert into employeewallet(employeeid, points) values(?,?)',
            [
                req.body.employeeid,
                req.body.points 
            ],
            function (error, result) {
                if (error) { 
                    console.log(error);
                    res.status(500).json({ status: false, message: 'Database Error....' });
                }
                else {
                    console.log(result);
                    res.status(200).json({ status: true, message: 'Employee record Succssfully....'});
                }
            }
        )
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Database Error....' });
    }
})

// display the student records...


router.get('/fetch_all_employees', function (req, res, next) {

    try {
        pool.query('SELECT E.*,(SELECT B.branchname FROM branch B WHERE B.branchid = E.branchid) AS branchname,(SELECT ST.statename FROM states ST WHERE ST.stateid = E.currentstate) AS statename,(SELECT C.cityname FROM cities C WHERE C.cityid = E.currentcity) AS cityname FROM employees E', function (error, result) {
            if (error) {
                console.log(error);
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


router.post('/edit_picture', upload.single('employeepicture'), function (req, res, next) {
    // console.log(req.body,req.file)
    try {
        pool.query('update employees set employeepicture=? where employeeid=?', [req.file.filename, req.body.employeeid], function (error, result) {
            console.log(req.file)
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

router.post('/delete_record', function (req, res, next) {
    try {

        pool.query('delete from employees where employeeid=?', [req.body.employeeid], function (error, result) {
            if (error) {
                // console.log(error)
                res.status(500).json({ status: false, message: 'Database Error....' });
            }
            else {
                // console.log(result)
                res.status(200).json({ status: true, message: 'Student Record Deleted Successfully.....' });
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Critical Error Please Contact Bankend Team....' });
    }
});

router.post('/edit_record', function (req, res, next) {
    console.log('hi ', req.body)
    try {
        pool.query('UPDATE employees SET branchid=?, department=?,otherno=?, employeename=?, emailid=?, mobileno=?, currentaddress=?, currentstate=?, currentcity=?, currentpincode=?,permanentaddress=?, permanentstate=?, permanentcity=?, permanentpincode=?, dob=?, gender=?, createddate=?, createdtime=?, userid=? WHERE employeeid=?',
            [
                req.body.branchid,
                req.body.department,
                req.body.otherno,
                req.body.employeename,
                req.body.emailid,
                req.body.mobileno,
                req.body.currentaddress,
                req.body.currentstate,
                req.body.currentcity,
                req.body.currentpincode,
                req.body.permanentaddress,
                req.body.permanentstate,
                req.body.permanentcity,
                req.body.permanentpincode,
                req.body.dob,
                req.body.gender,
                req.body.createddate,
                req.body.createdtime,
                req.body.userid,
                req.body.employeeid
	
            ], function (error, result) {
                if (error) {
                    console.log(error)
                    res.status(500).json({ status: false, message: 'Database Error Please Contact Bankend Team....' })
                }
                else {
                    console.log(result)
                    res.status(200).json({ status: true, message: 'Student Record Updated Successfully....' })
                }
            }
        )
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Critical Error Please Contact Bankend Team....' })
    }
})




module.exports = router;