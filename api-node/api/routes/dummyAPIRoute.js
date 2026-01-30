module.exports = app => {
    const controller = app.controllers.dummyAPI;

    app.route('/api/v1/dummy-api')
        .get(controller.dummyAPI);
}