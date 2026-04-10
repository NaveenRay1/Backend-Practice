const {Post,Comment} = require('../models/index');

const createComment = async(req,res)=>{
    try{

    const postId = req.params.id;
    const {body} = req.body;
    if(!body)return res.status(400).json({message:"body needed"});
    const post = await Post.findByPk(postId);
    if(!post)return res.status(404).json({message:"post not found"});
        const result = await Comment.create({body,postId});
        console.log("created",result);
        return res.status(201).json({message:"created comment",data:result});

    }catch(err){
        console.log('err',err);
        return res.status(500).json({message:"err",err:err.message});
    }
};

const getAllComments = async(req,res)=>{
    try{

    
     const postId = req.params.id;
      const post = await Post.findByPk(postId);
    if(!post)return res.status(404).json({message:"post not found"});
    const result = await Comment.findAll({where:{postId}});
    if(!result)return res.status(404).json({message:"no comments found"});
    console.log(result);
    return res.status(200).json({message:"all comments are",data:result});
    }
    catch(err){
        console.log('err',err);
        return res.status(500).json({message:'err',err:err.message});
    }
};

module.exports = {createComment,getAllComments};