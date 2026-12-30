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
    const postData = readPostForm(req.body)
    postData.owner = req.session.user._id

    if (req.body.image) {
        postData.images = [req.body.image]
    }

    await Post.create(postData)
    res.redirect('/posts')
}

async function edit(req, res) {
    const foundPost = await Post.findById(req.params.postId)

    if (!foundPost) {
        return res.status(404).render('error.ejs', { message: 'Post not found.' })
    }

    if (!isPostOwner(foundPost, req.session.user._id)) {
        return res.status(403).render('error.ejs', { message: 'Only the author can edit this post.' })
    }

    res.render('posts/edit.ejs', { post: foundPost })
}

async function update(req, res) {
    const foundPost = await Post.findById(req.params.postId)

    if (!foundPost) {
        return res.status(404).render('error.ejs', { message: 'Post not found.' })
    }

    if (!isPostOwner(foundPost, req.session.user._id)) {
        return res.status(403).render('error.ejs', { message: 'Only the author can edit this post.' })
    }

    const postData = readPostForm(req.body)

    if (typeof req.body.image === 'string') {
        const currentImages = foundPost.images || []
        const images = []

        if (req.body.image) {
            images.push(req.body.image)
        }

        for (let index = 1; index < currentImages.length; index++) {
            images.push(currentImages[index])
        }

        postData.images = images
    }

    await Post.findByIdAndUpdate(foundPost._id, postData, { runValidators: true })
    res.redirect(`/posts/${foundPost._id}`)
}

async function deletePost(req, res) {
    const foundPost = await Post.findById(req.params.postId)

    if (!foundPost) {
        return res.status(404).render('error.ejs', { message: 'Post not found.' })
    }

    if (!isPostOwner(foundPost, req.session.user._id)) {
        return res.status(403).render('error.ejs', { message: 'Only the author can delete this post.' })
    }

    await Post.findByIdAndDelete(foundPost._id)
    res.redirect('/posts')
}

function isPostOwner(post, userId) {
    return post.owner && post.owner.equals(userId)
}

function readPostForm(form) {
    return {
        title: form.title,
        location: form.location,
        category: form.category,
        body: form.body,
    }
}

module.exports = { index, show, showNewForm, create, edit, update, deletePost }
