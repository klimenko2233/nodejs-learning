const express = require('express');
const router = express.Router();

router.get('/:id/comments/:commentId', (req, res) => {
    const {id, commentId} = req.params;
    res.json({
        postId: id,
        commentId: commentId,
        message: `Comment ${commentId} for post ${id}`
    });
});

module.exports = router;