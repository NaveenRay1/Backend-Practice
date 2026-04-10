const {Post,Comment} = require('../models/index');


const createPost = async(req,res)=>{
    try{

    
    const {link,description} = req.body;
    if(!link || !description)return res.status(400).json({message:"link and description is needed"});
    const result = await Post.create({link,description});
    console.log(result);
        return res.status(201).json({message:"inserted",data:result});
    }
    catch(err){
        console.log(err,err);
        return res.status(500).json({message:"err",err:err.message});
    }

}

// now get all posts let's do it
const getAllPosts = async(req,res)=>{
    try{

    
    const result = await Post.findAll({include:Comment});
    if(result.length===0)return res.status(404).json({message:"not found"});
    console.log(result);
    return res.status(200).json({message:"List of all posts are",data:result});

    }
    catch(err){
        console.log('err',err);
        return res.status(500).json({message:"err",err:err.message});
    }
};

module.exports = {createPost,getAllPosts}