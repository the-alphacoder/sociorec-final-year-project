// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import axios from "axios";

// const initialState = {
//   followingPosts: null,
// };

// export const getFollowingPosts = createAsyncThunk(
//   "/api/v1/followingposts",
//   async (thunkAPI) => {
//     const response = await axios({
//       method: "post",
//       url: "/api/v1/followingposts",
//       headers: {
//         Authorization: localStorage.getItem("psnToken"),
//       },
//       data: {
//         id: localStorage.getItem("psnUserId"),
//       },
//     });

//     return response.data.payload;
//   }
// );

// async function insertComment(postId, commentContent) {
//   const response = await axios({
//     method: "post",
//     url: "/api/v1/insertcomment",
//     headers: {
//       Authorization: localStorage.getItem("psnToken"),
//     },
//     data: {
//       commentEntity: {
//         userId: localStorage.getItem("psnUserId"),
//         userFullname: localStorage.getItem("psnUserFirstName") + " " + localStorage.getItem("psnUserLastName"),
//         content: commentContent, 
//       },
//       postId: {
//         id: postId,
//       },
//     },
//   });
// }

// async function updateLove(postId, currentUserId) {
//     const response = await axios({
//         method: "post",
//         url: "/api/v1/lovepost",
//         headers: {
//          Authorization: localStorage.getItem("psnToken"),
//         },
//         data: {
//             id1: postId,
//             id2: currentUserId,
//         }
//     });
    
//     return response.data;
// }

// async function updateShare(postId, currentUserId) {
//     const response = await axios({
//         method: "post",
//         url: "/api/v1/sharepost",
//         headers: {
//          Authorization: localStorage.getItem("psnToken"),
//         },
//         data: {
//             id1: postId,
//             id2: currentUserId,
//         }
//     });
    
//     return response.data;
// }

// export const followingPostSlice = createSlice({
//   name: "followingPostSlice",
//   initialState,
//   reducers: {
//       addLove: (state, action) => {
//         if (state.followingPosts !== null) {
//             for (let i = 0; i < state.followingPosts.length; i++) {
//                 if (state.followingPosts[i].post.id === action.payload.postId) {
//                     if (!state.followingPosts[i].post.love.includes(action.payload.userId)) {
//                         state.followingPosts[i].post.love.push(action.payload.userId);
//                         updateLove(action.payload.postId, action.payload.userId);
//                     } else {
//                         state.followingPosts[i].post.love = state.followingPosts[i].post.love.filter(item => item !== action.payload.userId);
//                         updateLove(action.payload.postId, action.payload.userId);
//                     }
//                 }
//             }
//         }
//       },

//       addShare: (state, action) => {
//           if (state.followingPosts !== null) {
//               for (let i = 0; i < state.followingPosts.length; i++) {
//                   if (state.followingPosts[i].post.id === action.payload.postId) {
//                       state.followingPosts[i].post.share.push(action.payload.userId);
//                       updateShare(action.payload.postId, action.payload.userId);
//                   }
//               }
//           }
//       },

//       addComment: (state, action) => {
//         if (state.followingPosts !== null) {
//           for (let i = 0; i < state.followingPosts.length; i++) {
//             if (state.followingPosts[i].post.id === action.payload.postId) {
//               state.followingPosts[i].post.comment.push(action.payload.newComment);
//               insertComment(action.payload.postId, action.payload.newComment.content);
//             }
//           }
//         }
//       }
//   },
//   extraReducers: (builder) => {
//     builder.addCase(getFollowingPosts.fulfilled, (state, action) => {
//       state.followingPosts = action.payload;
//     });
//   },
// });

// export const {addLove, addShare, addComment} = followingPostSlice.actions;
// export default followingPostSlice.reducer;


import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  followingPosts: null,
};

// Fetch following posts (Feed)
export const getFollowingPosts = createAsyncThunk(
  "/api/v1/followingposts",
  async (_, thunkAPI) => {
    const response = await axios({
      method: "post",
      url: "/api/v1/followingposts",
      headers: {
        Authorization: localStorage.getItem("psnToken"),
      },
      data: {
        id: localStorage.getItem("psnUserId"),
      },
    });
    return response.data.payload;
  }
);

// Insert a comment
export const insertCommentThunk = createAsyncThunk(
  "posts/insertComment",
  async ({ postId, commentContent }, thunkAPI) => {
    const response = await axios({
      method: "post",
      url: "/api/v1/insertcomment",
      headers: {
        Authorization: localStorage.getItem("psnToken"),
      },
      data: {
        commentEntity: {
          userId: localStorage.getItem("psnUserId"),
          userFullname:
            localStorage.getItem("psnUserFirstName") +
            " " +
            localStorage.getItem("psnUserLastName"),
          content: commentContent,
        },
        postId: { id: postId },
      },
    });
    return response.data;
  }
);

// Love (like) a post
export const updateLoveThunk = createAsyncThunk(
  "posts/updateLove",
  async ({ postId, currentUserId }, thunkAPI) => {
    const response = await axios({
      method: "post",
      url: "/api/v1/lovepost",
      headers: {
        Authorization: localStorage.getItem("psnToken"),
      },
      data: {
        id1: postId,
        id2: currentUserId,
      },
    });
    return response.data;
  }
);

// Share a post
export const updateShareThunk = createAsyncThunk(
  "posts/updateShare",
  async ({ postId, currentUserId }, thunkAPI) => {
    const response = await axios({
      method: "post",
      url: "/api/v1/sharepost",
      headers: {
        Authorization: localStorage.getItem("psnToken"),
      },
      data: {
        id1: postId,
        id2: currentUserId,
      },
    });
    return response.data;
  }
);

export const followingPostSlice = createSlice({
  name: "followingPostSlice",
  initialState,
  reducers: {
    addLoveLocally: (state, action) => {
      if (state.followingPosts !== null) {
        for (let i = 0; i < state.followingPosts.length; i++) {
          if (state.followingPosts[i].post.id === action.payload.postId) {
            if (!state.followingPosts[i].post.love.includes(action.payload.userId)) {
              state.followingPosts[i].post.love.push(action.payload.userId);
            } else {
              state.followingPosts[i].post.love = state.followingPosts[i].post.love.filter(
                (item) => item !== action.payload.userId
              );
            }
          }
        }
      }
    },
    addShareLocally: (state, action) => {
      if (state.followingPosts !== null) {
        for (let i = 0; i < state.followingPosts.length; i++) {
          if (state.followingPosts[i].post.id === action.payload.postId) {
            state.followingPosts[i].post.share.push(action.payload.userId);
          }
        }
      }
    },
    addCommentLocally: (state, action) => {
      if (state.followingPosts !== null) {
        for (let i = 0; i < state.followingPosts.length; i++) {
          if (state.followingPosts[i].post.id === action.payload.postId) {
            state.followingPosts[i].post.comment.push(action.payload.newComment);
          }
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getFollowingPosts.fulfilled, (state, action) => {
        state.followingPosts = action.payload;
      });
    // Optionally you can handle insertCommentThunk, updateLoveThunk, updateShareThunk success states if needed
  },
});

export const createPostThunk = createAsyncThunk(
  "posts/createPost",
  async ({ postContent, file64StringWithType }, thunkAPI) => {
    const response = await axios({
      method: "post",
      url: "/api/v1/insertpost",
      headers: {
        Authorization: localStorage.getItem("psnToken"),
      },
      data: {
        id: null,
        userId: localStorage.getItem("psnUserId"),
        content: postContent,
        image: file64StringWithType,
        createdAt: null,
        love: null,
        share: null,
        comment: null,
      },
    });
    return response.data;
  }
);


// export const deletePostThunk = createAsyncThunk(
//   "posts/deletePost",
//   async (postId, thunkAPI) => {
//     const response = await axios({
//       method: "delete",
//       url: `/api/v1/deletepost/${postId}`,
//       headers: {
//         Authorization: localStorage.getItem("psnToken"),
//       },
//     });
//     return response.data;
//   }
// );

// export const deletePostThunk = createAsyncThunk(
//   "posts/deletePost",
//   async (postId, thunkAPI) => {
//     try {
//       const response = await axios.delete(`/api/v1/deletepost/${postId}`, {
//         headers: {
//           Authorization: localStorage.getItem("psnToken"),
//         },
//       });
//       return response.data;
//     } catch (error) {
//       console.error("Delete API error:", error.response?.data || error.message);
//       throw error;
//     }
//   }
// );
export const deletePostThunk = createAsyncThunk(
  "posts/deletePost",
  async (postId, thunkAPI) => {
    try {
      const response = await axios.delete(`/api/v1/deletepost/${postId}`, {
        headers: {
          Authorization: localStorage.getItem("psnToken"),
        },
      });
      return response.data;
    } catch (error) {
      console.error("Delete API error:", error.response?.data || error.message);
      throw error;
    }
  }
);


export const { addLoveLocally, addShareLocally, addCommentLocally } = followingPostSlice.actions;
export default followingPostSlice.reducer;
