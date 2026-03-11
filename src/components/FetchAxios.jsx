import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios';

const FetchAxios = () => {
    const [posts, setPosts] = useState([]);

    const loadPosts = async () => {
        const response = await axios.get('https://dummyjson.com/posts')
        console.log(response);
        setPosts(response.data.posts);
    }

    useEffect(() => {
        loadPosts();
    }, []);

  return (
    <>
      <h1>Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id} style={{listStyle: 'none'}}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

export default FetchAxios