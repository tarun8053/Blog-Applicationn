require('dotenv').config()
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

const userRouter = require('./routes/user');
const blogRouter = require('./routes/blog');
const { checkForAuthenticationCookies } = require('./middlewares/authentication');
const { Blog } = require('./models/blog');
const app = express();
const PORT = process.env.PORT || 8000;

/* ================= DATABASE ================= */

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

/* ================= MIDDLEWARES ================= */

// static files
app.use(express.static(path.join(__dirname, 'public')));

// form data
app.use(express.urlencoded({ extended: false }));

// cookies
app.use(cookieParser());

// auth (sets req.user)
app.use(checkForAuthenticationCookies('token'));

//  MAKE USER AVAILABLE TO ALL EJS + PARTIALS
app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});

/* ================= VIEW ENGINE ================= */

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

/* ================= ROUTES ================= */

// HOME
app.get('/', async (req, res) => {
  const allblogs = await Blog.find({})
    .sort({ createdAt: -1 });

  res.render('home', {
    blogs: allblogs
  });
});

// AUTH ROUTES
app.use('/', userRouter);

// BLOG ROUTES
app.use('/blog', blogRouter);

/* ================= SERVER ================= */

app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});
