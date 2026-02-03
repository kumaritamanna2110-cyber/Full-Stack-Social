const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', postController.getPosts);
router.post('/', auth, upload.single('image'), postController.createPost);
router.post('/:id/like', auth, postController.likePost);
router.post('/:id/comment', auth, postController.commentPost);

module.exports = router;
