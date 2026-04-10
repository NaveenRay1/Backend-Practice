const express = require('express');
const router = express.Router();

const {createComment,getAllComments} = require('../controllers/commentController');

router.post('/:id/comments', createComment) 
router.get('/:id/comments', getAllComments)

module.exports = router;