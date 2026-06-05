const express = require('express');
const { handleGenerateShortUrl, handleGetUrl, handleAnalytics } = require('../controller/url');

const router = express.Router()


router.route('/').post(handleGenerateShortUrl)
router.route('/:id').get(handleGetUrl)
router.route('/analytics/:id').get(handleAnalytics);
module.exports = router;