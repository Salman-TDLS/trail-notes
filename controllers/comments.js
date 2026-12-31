const Post = require('../models/post')

async function create(req, res) {
    const foundPost = await Post.findById(req.params.postId)

    if (!foundPost) {
        return res.status(404).render('error.ejs', { message: 'Post not found.' })
    }

    const body = req.body?.body
    if (typeof body !== 'string' || body === '') {
        return res.status(400).render('error.ejs', { message: 'Enter a comment before posting.' })
    }

    foundPost.comments.push({ body, author: req.session.user._id })
    await foundPost.save()
    res.redirect(`/posts/${foundPost._id}`)
}

module.exports = { create }
