const Post = require('../models/post')

async function index(req, res) {
    const posts = await Post.find()
    res.render('posts/index.ejs', { posts })
}

async function show(req, res) {
    const foundPost = await Post.findById(req.params.postId)
        .populate('owner', 'username')
        .populate('comments.author', 'username')

    if (!foundPost) {
        return res.status(404).render('error.ejs', { message: 'Post not found.' })
    }

    res.render('posts/show.ejs', { post: foundPost })
}

module.exports = { index, show }
