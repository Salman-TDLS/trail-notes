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

function showNewForm(req, res) {
    res.render('posts/new.ejs')
}

async function create(req, res) {
    const postData = {
        title: req.body.title,
        location: req.body.location,
        category: req.body.category,
        body: req.body.body,
        owner: req.session.user._id,
    }

    if (req.body.image) {
        postData.images = [req.body.image]
    }

    await Post.create(postData)
    res.redirect('/posts')
}

async function deletePost(req, res) {
    const foundPost = await Post.findById(req.params.postId)

    if (!foundPost) {
        return res.status(404).render('error.ejs', { message: 'Post not found.' })
    }

    if (!foundPost.owner || !foundPost.owner.equals(req.session.user._id)) {
        return res.status(403).render('error.ejs', { message: 'Only the author can delete this post.' })
    }

    await Post.findByIdAndDelete(foundPost._id)
    res.redirect('/posts')
}

module.exports = { index, show, showNewForm, create, deletePost }
