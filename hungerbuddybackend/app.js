var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors')


var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var categoryRouter =require('./routes/category');
var branchRouter = require('./routes/branch');
var statecityRouter = require('./routes/statecity');
var foodItemRouter = require('./routes/foodItem');
var batchRouter = require('./routes/batch');
var sectionRouter = require('./routes/section');
var studentRouter = require('./routes/student');
var employeeRouter = require('./routes/employee');
var adminRouter = require('./routes/admin');
var deliveryRouter = require('./routes/delivery');

var app = express();
app.use(cors())
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/category',categoryRouter);
app.use('/branch', branchRouter);
app.use('/statecity', statecityRouter);
app.use('/foodItem', foodItemRouter);
app.use('/batch', batchRouter);
app.use('/section', sectionRouter);
app.use('/student', studentRouter);
app.use('/employee', employeeRouter);
app.use('/admin', adminRouter);
app.use('/delivery', deliveryRouter);

module.exports = app;
 