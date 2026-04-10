
const {DataTypes} = require('sequelize');
const sequelize = require("../config/db");
const Post = require('./Post');
const Comment = require('./Comment');

// now define the realations here
//firstly Post to comment 1 post can have multiple comments
Post.hasMany(Comment,{foreignKey:'postId'});
Comment.belongsTo(Post,{foreignKey:'postId'});

module.exports = {Post,Comment};
