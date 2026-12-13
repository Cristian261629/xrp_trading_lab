const binanceService = require('../services/binance.service');

const getMarketPrice = async (req, res) => {
    try {
        const symbol = req.query.symbol || 'XRPUSDT';

        const price = await binanceService.getPrice(symbol);

        res.json({
            status: 'success',
            data: price
        });

    } catch (error) {
        console.error('Error obteniendo precio:', error.message);

        res.status(500).json({
            status: 'error',
            message: 'No fue posible obtener el precio del mercado'
        });
    }
};

module.exports = {
    getMarketPrice
};