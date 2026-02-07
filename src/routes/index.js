function setRoutes(app) {
    app.get('/', (req, res) => {
        res.send('Welcome to the Node.js Express application!');
    });

    // Additional routes can be added here
}

module.exports = setRoutes;