// here we will create fucntions
// functions to create a post
const API = 'http://localhost:3000';
// function to fetch
async function fetchPosts(){
    try{

    
    const result = await fetch(`${API}/posts`);
    const data = await result.json();
    showPosts(data.data);
    }
    catch(err){
        console.log(err);
    }

}
function showPosts(data){
    // now u have array of posts and comments
  const postContainer = document.getElementById('post-container');
  postContainer.innerHTML = '';
//   now loop over each posts 
    data.forEach((post)=>{
        const postDivEl = document.createElement('div');
        postDivEl.innerHTML = `
        <h3>link : ${post.link}</h3>
        <p>descripition:${post.description}</p>
        <h3>Comments</h3>
         <div id="comments-${post.id}">
            ${commentRender(post.comments)}
         </div>
         <input id="comment-input${post.id}" placeholder="write a comment">
         <button onClick="addComment(${post.id})">Comment</button>
        `
        postContainer.appendChild(postDivEl);
    })
}
function commentRender(comments){
    if(comments.length===0)return `<p>no comments yet</p>`
    return comments.map((c)=>`<p>anonymous: ${c.body}</p>`).join('');
}
async function addComment(postId){
    try{

    
    const commentEl = document.getElementById(`comment-input${postId}`);
    const body = commentEl.value;
        await fetch(`${API}/posts/${postId}/comments`,{
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({body})
        })
        fetchPosts();
    }
    catch(err){
        console.log(err);
    }
}
async function createPost(){
    try{

  
    const linkInput = document.getElementById('link-input');
    const descriptionIntput = document.getElementById('description-input');
    
    // we will got read the inputs
    const link = linkInput.value;
    const description = descriptionIntput.value;
    // now we have everything
    // just send data and create
   
    await fetch('http://localhost:3000/posts',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({link,description})
    });
  
    fetchPosts();
}
catch(err){
    console.log(err);
    };
}
const postBtn = document.getElementById('post-btn');
postBtn.addEventListener('click',createPost);
fetchPosts();
// now we will write function which will fetch all comments and posts