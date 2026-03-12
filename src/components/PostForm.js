import React, {useState, useEffect} from "react";
import { createPost, updatePost } from "../services/postService";

export default function PostForm({ posts, setPosts, editingPost, setEditingPost }){
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    useEffect( () => {
        if(editingPost){
            setTitle(editingPost.title);
            setBody(editingPost.body);
        }else{
            setTitle("");
            setBody("");
        }
    }, [editingPost])

    const handleSubmit = (e) => {
        e.preventDefault(); //prevent refresh the page after submit 

        if(editingPost){
            editPost(editingPost);
        }else{
            addPost();
        }

        setTitle("");
        setBody("");
        setEditingPost(null);
    }

    const addPost = async() => {
        try{
            const result = await createPost({title, body});
            console.log(result.data);
            setPosts([...posts, result.data]);
            
        }catch(err){
            console.error(err);
        }
    }

    const editPost = async(editingPost) => {
        try{
            const result = await updatePost(editingPost.id, {title, body});
            // console.log(result);
            setPosts(posts.map(post => (post.id === editingPost.id ? result.data : post)));
            
        }catch(err){
            console.error(err);
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>Title</div>
            <input type="text" value={title} onChange={ (e) => setTitle(e.target.value)}></input>

            <div>Body</div>
            <textarea value={body} onChange={ (e) => setBody(e.target.value)}></textarea>
            <div>
                <button type="submit">{ editingPost ? "Edit" : "Add"}</button>
            </div>
        </form>
    );
}