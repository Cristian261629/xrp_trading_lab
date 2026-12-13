const axios = require('axios');

const BINANCE_BASE_URL = 'https://data-api.binance.vision';

const getPrice = async (symbol) => {

    const response = await axios.get(
        `${BINANCE_BASE_URL}/api/v3/ticker/price`,
        {
            params: {
                symbol: symbol
            }
        }
    );

    return response.data;
};

module.exports = {
    getPrice
};