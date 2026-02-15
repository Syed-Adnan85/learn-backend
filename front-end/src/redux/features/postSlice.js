import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";


export const getPosts = createAsyncThunk(
    "posts/get",
    async()=>{
        try {
            const res = await api.get("/post/get");
            return res.data
        } catch (error) {
            console.log(error)
        }
    }
)
export const addPost = createAsyncThunk(
    "posts/add",
    async (data, {rejectWithValue })=>{
        try {
           const res= await api.post("/post/create", data);
           return res.data
        } catch (error) {
                  return rejectWithValue(error.response?.data || error.message);

        }
    }
)

export const deletePost = createAsyncThunk(
    "posts/delete",
    async(id, {rejectWithValue})=>{
      try {
        const  res= await api.delete(`/post/delete/${id}`);
          return id;
      } catch (error) {
        return rejectWithValue(error.message)
      }
    }
)
export const likePost= createAsyncThunk(
    "posts/likePost",
    async (id)=>{
try {
           const res= await api.post(`/post/${id}/likes`);
            return res.data;
    
} catch (error) {
   return error.message; 
}  
  }
)

const initialState ={
    posts :[],
    loading:false,
    error:null,

}

const postSlice= createSlice({
    name:"postslice",
    initialState,
    extraReducers:(builder)=>{
        // get posts 
        builder.addCase(getPosts.pending, (state)=>{
            state.loading=true;
                    state.error = null;

        })
        .addCase(getPosts.fulfilled, (state, action)=>{
            state.loading = false;
            state.posts=action.payload;
            
            
        })
        .addCase(getPosts.rejected, (state, action)=>{
            state.loading=false;
            state.error=[];
        })

        // create post

        .addCase(addPost.pending, (state)=>{
            state.loading=true;
            
        })
        .addCase(addPost.fulfilled, (state, action)=>{
            state.loading=false;
            state.posts.unshift(action.payload);

        })
        .addCase(addPost.rejected, (state, action)=>{
            state.loading=false;
            state.error=action.payload

        })

        // delete post 

        .addCase(deletePost.pending, (state)=>{
            state.loading=true;
            
        })
        .addCase(deletePost.fulfilled, (state, action)=>{
   state.loading = false;
   state.posts = state.posts.filter(
      (post) => post._id !== action.payload
   );
})
        .addCase(deletePost.rejected, (state, action)=>{
            state.loading=false;
            state.error=action.payload

        })
        
        // like post 

        .addCase(likePost.fulfilled, (state, action)=>{

            const index = state.posts.findIndex((post)=> post._id === action.payload._id
            )
            if (index !== -1){
         state.posts[index] = action.payload;
            }

        })
        
    
    }
}

)


export default postSlice.reducer