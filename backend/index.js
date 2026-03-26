const express = require('express');
const sequelize = require('./db/connection');
const Producto = require('./modelos/product_v6');

var cors = require('cors')

const app = express();

app.use(express.json());
app.use(cors());

app.get('/api/product-avg-category', async (req, resp) => {
    try {
        const data = await Producto.findAll({
            attributes: [
                [sequelize.literal('`category.code`'), 'category'],
                [sequelize.fn('AVG', sequelize.col('value')), 'avg_value']
            ],
            group: [sequelize.literal('`category.code`')]
        });

        resp.status(200).json(data);

    } catch (error) {
        resp.status(500).json({ message: 'Error: ' + error });
    }
});

app.get('/api/product-count-brand', async (req, resp) => {
    try {
        const data = await Producto.findAll({
            attributes: [
                [sequelize.literal('`brand.code`'), 'brand'],
                [sequelize.fn('COUNT', sequelize.col('*')), 'total_products']
            ],
            group: [sequelize.literal('`brand.code`')]
        });

        resp.status(200).json(data);

    } catch (error) {
        resp.status(500).json({ message: 'Error: ' + error });
    }
});

app.listen(5000, () => {
    console.log('Servidor corriendo en el puerto 5000');
});

