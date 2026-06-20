const express = require('express');
const morgan = require('morgan');
const app = express();
const routeHandler = require('./routes');
const cors = require('cors');

app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

app.use('/trivia/api', routeHandler);

module.exports = app;