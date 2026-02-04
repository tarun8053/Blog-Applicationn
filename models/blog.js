const { Schema, model } = require('mongoose');

const blogSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  body: {
    type: String,
    required: true,
  },
  coverImageURL: {
    type: String,
    default: "/images/avtar.png",
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'user',
  },
  comments: [
    {
      type: Schema.Types.ObjectId,
      ref: 'comment',
    }
  ]
}, { timestamps: true });

const Blog = model('blog', blogSchema);

module.exports = { Blog };
