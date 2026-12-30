const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
    body: {
        type: String,
        required: true,
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
})

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
        // https://mongoosejs.com/docs/validation.html#built-in-validators
        enum: ['Historic Site', 'Food Spot', 'Outdoors', 'Culture Site', 'Shopping'],
    },
    body: {
        type: String,
        required: true,
    },
    images: [{
        type: String,
        required: true,
    }],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    favouritedBy: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }],
    comments: [commentSchema],
})

const Post = mongoose.model('Post', postSchema)

module.exports = Post
