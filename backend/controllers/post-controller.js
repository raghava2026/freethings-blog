
import Post from '../model/post.js';


export const createPost = async (request, response) => {
    try {
        const post = await new Post(request.body);
        // Ensure the username matches the authenticated user
        if (request.user && request.user.username) {
            post.username = request.user.username;
        }
        await post.save();

        response.status(200).json(post);
    } catch (error) {
        response.status(500).json(error);
    }
}

export const updatePost = async (request, response) => {
    try {
        const post = await Post.findById(request.params.id);

        if (!post) {
            return response.status(404).json({ msg: 'Post not found' });
        }

        // Check if the authenticated user is the author of the post
        if (post.username !== request.user.username) {
            return response.status(403).json({ msg: 'You are not authorized to update this post' });
        }

        const updatedPost = await Post.findByIdAndUpdate(request.params.id, { $set: request.body }, { new: true });

        response.status(200).json(updatedPost);
    } catch (error) {
        response.status(500).json(error);
    }
}

export const deletePost = async (request, response) => {
    try {
        const post = await Post.findById(request.params.id);

        if (!post) {
            return response.status(404).json({ msg: 'Post not found' });
        }

        // Check if the authenticated user is the author of the post
        if (post.username !== request.user.username) {
            return response.status(403).json({ msg: 'You are not authorized to delete this post' });
        }

        await Post.findByIdAndDelete(request.params.id);

        response.status(200).json('post deleted successfully');
    } catch (error) {
        console.error(error);
        response.status(500).json({ msg: 'Error deleting post' });
    }
};


import mongoose from 'mongoose';

export const getPost = async (request, response) => {
    try {
        const { id } = request.params;

        // 1️⃣ Check valid MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return response.status(400).json({ msg: 'Invalid post ID format' });
        }

        // 2️⃣ Find post
        const post = await Post.findById(id);

        // 3️⃣ If post not found
        if (!post) {
            return response.status(404).json({ msg: 'Post not found' });
        }

        // Add a field to indicate if the current user can edit this post
        const canEdit = post.username === request.user?.username;
        post._doc.canEdit = canEdit;

        // 4️⃣ Success
        response.status(200).json(post);

    } catch (error) {
        console.error(error);
        response.status(500).json({ msg: 'Error fetching post' });
    }
};


export const getAllPosts = async (request, response) => {
    let username = request.query.username;
    let category = request.query.category;
    let posts;
    try {
        if (username)
            posts = await Post.find({ username: username });
        else if (category)
            posts = await Post.find({ categories: category });
        else
            posts = await Post.find({});

        response.status(200).json(posts);
    } catch (error) {
        response.status(500).json(error)
    }
}