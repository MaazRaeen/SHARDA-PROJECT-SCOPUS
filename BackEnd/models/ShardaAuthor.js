const mongoose = require('mongoose');

/**
 * Sharda Author-Department Schema
 * Stores extracted Sharda authors with their departments
 */
const shardaAuthorSchema = new mongoose.Schema({
  authorName: {
    type: String,
    required: true,
    trim: true
  },
  department: {
    type: String,
    required: true,
    trim: true
  },
  sourcePaper: {
    type: String,
    trim: true
  },
  publisher: {
    type: String,
    trim: true
  },
  paperTitle: {
    type: String,
    trim: true
  },
  year: {
    type: Number
  },
  paperType: {
    type: String,
    trim: true
  },
  doi: {
    type: String,
    trim: true
  },
  link: {
    type: String,
    trim: true
  },
  citedBy: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true,
  versionKey: false
});

// Index for faster queries
shardaAuthorSchema.index({ authorName: 1 });
shardaAuthorSchema.index({ department: 1 });
shardaAuthorSchema.index({ paperTitle: 'text' });

const ShardaAuthor = mongoose.model('ShardaAuthor', shardaAuthorSchema);

module.exports = ShardaAuthor;

