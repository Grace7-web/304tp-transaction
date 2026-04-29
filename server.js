const express = require('express');
const sequelize = require('./config/database');
const routes = require('./routes/banqueRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
app.use(express.json());

// Swagger Config
const specs = swaggerJsdoc({
    definition: { openapi: '3.0.0', info: { title: 'MboaBank API', version: '1.0' } },
    apis: ['./routes/*.js'],
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use('/api', routes);

const PORT = process.env.PORT || 3000;
sequelize.sync().then(() => {
    app.listen(PORT, () => console.log(`Démarré sur le port ${PORT}`));
});