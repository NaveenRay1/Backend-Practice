const {DataTypes} = require('sequelize');

const sequelize = require('../config/db');

const Post = sequelize.define('Post',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    link:{
        type:DataTypes.STRING,
        allowNull:false
    },
    description:{
        type:DataTypes.TEXT,
        allowNull:false
    }
});


module.exports = Post;
