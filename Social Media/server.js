const express = require('express');
const sequelize = require('./config/db');
const {Post, Comment} = require('./models/index');
const postRoute = require('./routes/postRoutes');
const commentRoute = require('./routes/commentRoutes');
const app = express();

const path = require('path');
app.use(express.json());
app.use(express.static('public'))
app.get('/',(req,res)=>{
    console.log('api fetching data');
    res.send('working');
})
app.use('/posts',postRoute);
app.use('/posts', commentRoute)

async function startServer(params) {
   try {
        await sequelize.sync({alter:true});
        console.log('database synced');
        app.listen(3000, () => console.log('server running'));
    } catch(err) {
        console.log('err', err.message);
    }
}
startServer();