const express = require('express');
const {handleGenerateSortURL, handleGetAnalytics} = require('../controllers/url')

const router = express.Router();

router.post('/', handleGenerateSortURL);

router.get('/analytics/:shortId', handleGetAnalytics)

module.exports = router;