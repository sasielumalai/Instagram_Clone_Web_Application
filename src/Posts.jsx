import React, { useEffect, useState } from 'react'

function Posts() {
const[posts,setPosts]=useState([]);//return value is array so inside[]
useEffect(()=>{
  fetch('http://localhost:3000/posts').
  then((data)=>data.json()).
  then((data=>setPosts(data))).
  catch(err=>console.log(err))
},[]);

  return (
    <div className='d-flex justify-content-center'>
      {posts.length >0 ? (
        <div className='my-3'>
       
          {posts.map((post)=>(
            <div key={post.id}>
              <div className='d-flex'>
                <img className='dp rounded-circle' src={post.user.profilePic} alt="Profile Pic" />
                <h5>{post.user.username}</h5>
              </div>
              <img  className='image'src={post.img} alt="post" />
              <div>
                <i className="bi bi-suit-heart"></i>
                
                  <i className="bi bi-chat"></i>
              
                  <i className="bi bi-share"></i>
                 </div>
                <div>
                 <b> {post.likes} Likes</b>
                </div>
                <p>{post.caption}</p>
             

            </div>

          ))}
        </div>
        ):(
          <div>
            Loading Posts
          </div>
        )
      }
        
      

    </div>
  )
}

export default Posts

// npx json-server --watch db/db.json --port 3000 --static ./data