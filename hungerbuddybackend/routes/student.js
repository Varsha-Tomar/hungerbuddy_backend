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
router.post('/batch_id_fill', function (req, res, next) {
    pool.query('select * from batch where branchid=?', [req.body.branchid], function (error, result) {
        if (error) {
            // console.log(error);
            res.status(500).json({ status: false, message: 'Batch Database error...' });
        }
        else {
            // console.log(result);
            res.status(200).json({ status: true, message: 'Batch Fill Successfully...', data: result });
        }
    })
});
router.post('/section_id_fill', function (req, res, next) {
    pool.query('select * from section where batchid=?', [req.body.batchid], function (error, result) {
        if (error) {
            console.log(error);
            res.status(500).json({ status: false, message: 'Batch Database error...' });
        }
        else {
            // console.log(result);
            res.status(200).json({ status: true, message: 'Batch Fill Successfully...', data: result });
        }
    })
});

/*
router.post('/submit_record', upload.single('studentpicture'), function (req, res, next) {
    // console.log(req.body)
    try {
        pool.query('INSERT INTO students(enrollmentno,branchid, batchid, sectionid,studentname, dob, gender, fathername, mothername, emailid,mobileno, fathercontact, mothercontact,currentaddress, currentstate,currentcity, currentpincode, permanentaddress, permanentstate, permanentcity, permanentpincode,studentpicture, createddate, createdtime, userid,aadharno) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            [
                req.body.enrollmentno,
                req.body.branchid,
                req.body.batchid,
                req.body.sectionid,
                req.body.studentname,
                req.body.dob,
                req.body.gender,
                req.body.fathername,
                req.body.mothername,
                req.body.emailid,
                req.body.mobileno,
                req.body.fathercontact,
                req.body.mothercontact,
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
                    console.log(result.insertId);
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
*/

router.post('/submit_record', upload.single('studentpicture'), function (req, res, next) {
    try {
        pool.query('INSERT INTO students (enrollmentno, branchid, batchid, sectionid, studentname, dob, gender,fathername, mothername, emailid, mobileno, fathercontact, mothercontact,currentaddress, currentstate, currentcity, currentpincode,permanentaddress, permanentstate, permanentcity, permanentpincode,studentpicture,createddate, createdtime, userid, aadharno) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
           [
            req.body.enrollmentno,
            req.body.branchid,
            req.body.batchid,
            req.body.sectionid,
            req.body.studentname,
            req.body.dob,
            req.body.gender,
            req.body.fathername,
            req.body.mothername,
            req.body.emailid,
            req.body.mobileno,
            req.body.fathercontact,
            req.body.mothercontact,
            req.body.currentaddress,
            req.body.currentstate,
            req.body.currentcity,
            req.body.currentpincode,
            req.body.permanentaddress,
            req.body.permanentstate,
            req.body.permanentcity,
            req.body.permanentpincode,
            req.file?.filename,
            req.body.createddate,
            req.body.createdtime,
            req.body.userid,
            req.body.aadharno
        ], function (error, result) {
            if (error) {
                console.log(error);
                return res.status(500).json({ status: false, message: 'Database Error....' });
            }
            console.log("Inserted student ID:", result.insertId);
            pool.query("INSERT INTO studentwallet(enrollmentno, points) VALUES(?, 0)",
                [req.body.enrollmentno],
                function (err) {
                    if (err) {
                        console.log(err);
                        return res.status(500).json({ status: false, message: 'Wallet creation failed' });
                    }

                    res.status(200).json({
                        status: true,
                        message: 'Student record and wallet created successfully.'
                    });
                }
            );
        });

    } catch (e) {
        console.log(e);
        res.status(500).json({ status: false, message: 'Critical Error in backend...' });
    }
});



router.post('/make_wallet', function (req, res, next) {
    console.log(req.body);
    try {
        pool.query('insert into studentwallet(enrollmentno, points) values(?,?)',
            [
                req.body.enrollmentno,
                req.body.points
            ],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ status: false, message: 'Database Error....' });
                }
                else {
                    console.log(result);
                    res.status(200).json({ status: true, message: 'Food Item Submit Succssfully....' });
                }
            }
        )
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Database Error....' });
    }
})

// display the student records...

router.get('/fetch_all_students', function (req, res, next) {

    try {
        pool.query('SELECT S.*,(SELECT B.branchname FROM branch B WHERE B.branchid = S.branchid) AS branchname,(SELECT G.batchname FROM batch G WHERE G.batchid = S.batchid) AS batchname,(SELECT Y.sectionname FROM section Y WHERE Y.sectionid = S.sectionid) AS sectionname,(SELECT ST.statename FROM states ST WHERE ST.stateid = S.currentstate) AS statename,(SELECT C.cityname FROM cities C WHERE C.cityid = S.currentcity) AS cityname FROM students S', function (error, result) {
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


router.post('/edit_picture', upload.single('studentpicture'), function (req, res, next) {
    // console.log(req.body,req.file)
    try {
        pool.query('update students set studentpicture=? where enrollmentno=?', [req.file.filename, req.body.enrollmentno], function (error, result) {
            // console.log(req.file)
            if (error) {
                console.log(error)
                res.status(500).json({ status: false, message: 'Database Error Please Contact backend Team....' })
            }
            else {
                // console.log(result)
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

        pool.query('delete from students where enrollmentno=?', [req.body.enrollmentno], function (error, result) {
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
        pool.query('UPDATE students SET branchid=?, batchid=?, sectionid=?, studentname=?,fathername=?,mothername=?,emailid=?,mobileno=?,fathercontact=?, mothercontact=?,currentaddress=?,currentstate=?,currentcity=?,currentpincode=?,permanentaddress=?,permanentstate=?,permanentcity=?,permanentpincode=?,dob=?,gender=?,createddate=?,createdtime=?,userid=?, aadharno=? WHERE enrollmentno=?',
            [
                req.body.branchid,
                req.body.batchid,
                req.body.sectionid,
                req.body.studentname,
                req.body.fathername,
                req.body.mothername,
                req.body.emailid,
                req.body.mobileno,
                req.body.fathercontact,
                req.body.mothercontact,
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
                req.body.aadharno,
                req.body.enrollmentno
	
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