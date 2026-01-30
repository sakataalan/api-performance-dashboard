const express = require('express');
const bodyParser = require('body-parser');
const config = require('config');
const consign = require('consign');

const responseTime = require ('../api/middlewares/responseTime');

module.exports = () => {
    const app = express();

    //env
    app.set('port', process.env.PORT || config.get('server.port'));

    //middlewares
    app.use(responseTime);
    app.use(bodyParser.json());

    consign({cwd: 'api'})
        .then('data')
        .then('controllers')
        .then('routes')
        .into(app)

    return app;
}