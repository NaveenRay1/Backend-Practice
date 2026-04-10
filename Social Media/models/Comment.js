const {DataTypes} = require('sequelize');

const sequelize = require('../config/db');

const Comment = sequelize.define('comment',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    body:{
        type:DataTypes.TEXT,
        allowNull:false
    }

   
});

module.exports = Comment;