import BlogPost from '../models/BlogPost.js';

// Get only published blog posts for public view
export const getBlogPosts = async (req, res) => {
  const { page = 1, limit = 12, category, search } = req.query;

  const query = {
    status: 'published',
    publishedAt: { $lte: new Date() }
  };

  if (category) {
    query.category = category;
  }

  if (search) {
    const searchRegex = new RegExp(search, 'i');
    query.$or = [
      { title: searchRegex },
      { excerpt: searchRegex },
      { category: searchRegex },
      { tags: { $in: [searchRegex] } }
    ];
  }

  try {
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const posts = await BlogPost.find(query)
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const total = await BlogPost.countDocuments(query);

    res.json({
      status: 'success',
      posts,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Failed to fetch blog posts.' });
  }
};

// Get single published post
export const getBlogPostBySlug = async (req, res) => {
  const { slug } = req.params;

  try {
    const post = await BlogPost.findOne({
      slug: slug.toLowerCase(),
      status: 'published',
      publishedAt: { $lte: new Date() }
    }).lean();

    if (!post) {
      return res.status(404).json({ status: 'error', message: 'Post not found.' });
    }

    res.json({ status: 'success', post });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Failed to fetch post.' });
  }
};

// Admin: Get all posts (includes drafts & scheduled)
export const getAdminBlogPosts = async (req, res) => {
  try {
    const posts = await BlogPost.find({})
      .sort({ updatedAt: -1 })
      .lean();
    res.json({ status: 'success', posts });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Failed to fetch admin blog posts.' });
  }
};

// Admin: Create Post
export const createBlogPost = async (req, res) => {
  try {
    const postData = req.body;
    if (postData.slug) {
      postData.slug = postData.slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    const newPost = await BlogPost.create(postData);
    res.status(201).json({ status: 'success', post: newPost });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ status: 'error', message: 'An article with this slug already exists.' });
    }
    res.status(400).json({ status: 'error', message: err.message });
  }
};

// Admin: Update Post
export const updateBlogPost = async (req, res) => {
  const { id } = req.params;
  try {
    const postData = req.body;
    if (postData.slug) {
      postData.slug = postData.slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    const post = await BlogPost.findByIdAndUpdate(id, postData, { new: true, runValidators: true });
    if (!post) {
      return res.status(404).json({ status: 'error', message: 'Post not found.' });
    }
    res.json({ status: 'success', post });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ status: 'error', message: 'An article with this slug already exists.' });
    }
    res.status(400).json({ status: 'error', message: err.message });
  }
};

// Admin: Delete Post
export const deleteBlogPost = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await BlogPost.findByIdAndDelete(id);
    if (!post) {
      return res.status(404).json({ status: 'error', message: 'Post not found.' });
    }
    res.json({ status: 'success', message: 'Post deleted successfully.' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: 'Failed to delete post.' });
  }
};
