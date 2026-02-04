const { Router } = require('express');
const multer = require('multer');
const path = require('path');
const { Blog } = require('../models/blog');
const { Comment } = require('../models/comment');

const router = Router();

/* ================= MULTER CONFIG ================= */

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve('./public/upload'));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;
    cb(null, fileName);
  }
});

const upload = multer({ storage });

/* ================= ADD BLOG PAGE ================= */

router.get('/add-new', (req, res) => {
  return res.render('addBlogs', {
    user: req.user
  });
});

/* ================= READ SINGLE BLOG ================= */

router.get('/:id', async (req, res) => {
  const blogs = await Blog.findById(req.params.id)
    .populate('createdBy')
    .populate({
      path: 'comments',
      populate: { path: 'createdBy' }
    });

   const comments = await Comment.find({ blogId: req.params.id })
  .populate('createdBy');

  //console.log("this is comment" , comments)
  return res.render('blogs', {
    blogs,
    user: req.user,
    comments,
  });
});

/* ================= CREATE BLOG ================= */

router.post('/', upload.single('coverImageURL'), async (req, res) => {
  const { title, body } = req.body;

  const blog = await Blog.create({
    title,
    body,
    createdBy: req.user._id,
    coverImageURL: req.file ? `/upload/${req.file.filename}` : undefined
  });

  return res.redirect(`/blog/${blog._id}`);
});

/* ================= ADD COMMENT ================= */

router.post('/comment/:blogId', async (req, res) => {
  const comment = await Comment.create({
    content: req.body.content,
    blogId: req.params.blogId,
    createdBy: req.user._id
  });

  await Blog.findByIdAndUpdate(req.params.blogId, {
    $push: { comments: comment._id }
  });

  return res.redirect(`/blog/${req.params.blogId}`);
});

module.exports = router;
