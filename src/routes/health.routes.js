const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        status: 'ok',
        message: 'XRP Trading Lab funcionando'
    });
});

module.exports = router;