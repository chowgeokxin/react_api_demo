import React, {useState, useEffect} from 'react';
import { getPost, deletePost } from '../services/postService';
import PostForm from './PostForm';

export default function Post(){

    const [posts, setPosts] = useState([]);
    const [editingPost, setEditingPost] = useState(null);

    // once the component are ready
    useEffect(() => {
        // const response = getPost(); //get Promise
        // console.log(response);

        // Method 1:
        // get actual data 
        // getPost.then((result) => {
        //     console.log(result);
        // }).catch((err) => {
        //     console.error(err);
        // })

        // Method 2: 
        const fetchData = async() => {
            // step 1 : try catch
            // step 2 : await 
            try{
                const result = await getPost();
                // console.log(result);
                setPosts(result.data);
                
            }catch(err){
                console.error(err);
            }
        }

        fetchData();

    }, []);

    const handleDelete = async(id)=>{
        console.log(id);

        try{
            const result = await deletePost(id);
            const update = posts.filter((post) => post.id !== id);
            setPosts(update);
            // setPosts(posts.filter((post) => post.id !== id));
            console.log(result);
            
        }catch(err){
            console.log(err);
            
        }
    }

    const handleUpdate = (post) => {
        setEditingPost(post);
    }

    return (
        <div>
            <h1>Post</h1>
            <PostForm posts={posts} setPosts={setPosts} editingPost={editingPost} setEditingPost={setEditingPost}>Create Post</PostForm>
            <ul>
                {
                    posts.map(post => (
                        <li key={post.id}>
                            <h2>{post.title}</h2>
                            <p>{post.body}</p>
                            <button onClick={ () => handleUpdate(post)}>Update</button>
                            <button onClick={ () => handleDelete(post.id)}>Delete</button>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}