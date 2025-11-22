
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Initial state
const initialState = {
  suggestedUsers: [],
  loading: false,
  error: null,
};

// Thunk to fetch suggested users
export const fetchSuggestedUsers = createAsyncThunk(
  "suggested/fetchSuggestedUsers",
  async (userId, thunkAPI) => {
    try {
      const response = await axios.post("/api/v1/suggestedpeople", { id: userId }, {
        headers: {
          Authorization: localStorage.getItem("psnToken"),
        },
      });
      return response.data.payload;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || "Something went wrong");
    }
  }
);

// Slice
export const suggestedSlice = createSlice({
  name: "suggested",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuggestedUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSuggestedUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.suggestedUsers = action.payload;
      })
      .addCase(fetchSuggestedUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default suggestedSlice.reducer;

// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// // Initial state
// const initialState = {
//   suggestedUsers: [],
//   loading: false,
//   error: null,
//   followStatus: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
//   currentPage: 1,
//   hasMore: true
// };

// // Thunks
// export const fetchSuggestedUsers = createAsyncThunk(
//   "suggested/fetchSuggestedUsers",
//   async ({ userId, page = 1 }, thunkAPI) => {
//     try {
//       const response = await axios.post(
//         "/api/v1/suggestedpeople", 
//         { id: userId, page }, 
//         {
//           headers: {
//             Authorization: localStorage.getItem("psnToken"),
//           },
//         }
//       );
//       return {
//         users: response.data.payload,
//         page,
//         hasMore: response.data.hasMore // Assuming backend returns this
//       };
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to fetch suggestions");
//     }
//   }
// );

// export const followUser = createAsyncThunk(
//   "suggested/followUser",
//   async ({ followerId, userId }, thunkAPI) => {
//     try {
//       await axios.post(
//         `/api/v1/follow/${userId}`,
//         { followerId },
//         {
//           headers: {
//             Authorization: localStorage.getItem("psnToken"),
//           },
//         }
//       );
//       return userId;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to follow user");
//     }
//   }
// );

// export const unfollowUser = createAsyncThunk(
//   "suggested/unfollowUser",
//   async ({ followerId, userId }, thunkAPI) => {
//     try {
//       await axios.delete(
//         `/api/v1/follow/${userId}`,
//         {
//           headers: {
//             Authorization: localStorage.getItem("psnToken"),
//           },
//           data: { followerId }
//         }
//       );
//       return userId;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to unfollow user");
//     }
//   }
// );

// // Slice
// export const suggestedSlice = createSlice({
//   name: "suggested",
//   initialState,
//   reducers: {
//     resetSuggestions: (state) => {
//       state.suggestedUsers = [];
//       state.currentPage = 1;
//       state.hasMore = true;
//     }
//   },
//   extraReducers: (builder) => {
//     builder
//       // Fetch Suggested Users
//       .addCase(fetchSuggestedUsers.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchSuggestedUsers.fulfilled, (state, action) => {
//         state.loading = false;
//         state.suggestedUsers = action.payload.page === 1 
//           ? action.payload.users 
//           : [...state.suggestedUsers, ...action.payload.users];
//         state.currentPage = action.payload.page;
//         state.hasMore = action.payload.hasMore;
//       })
//       .addCase(fetchSuggestedUsers.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
      
//       // Follow User
//       .addCase(followUser.pending, (state) => {
//         state.followStatus = 'loading';
//       })
//       .addCase(followUser.fulfilled, (state, action) => {
//         state.followStatus = 'succeeded';
//         state.suggestedUsers = state.suggestedUsers.map(user =>
//           user._id === action.payload ? { ...user, isFollowing: true } : user
//         );
//       })
//       .addCase(followUser.rejected, (state, action) => {
//         state.followStatus = 'failed';
//         state.error = action.payload;
//       })
      
//       // Unfollow User
//       .addCase(unfollowUser.pending, (state) => {
//         state.followStatus = 'loading';
//       })
//       .addCase(unfollowUser.fulfilled, (state, action) => {
//         state.followStatus = 'succeeded';
//         state.suggestedUsers = state.suggestedUsers.map(user =>
//           user._id === action.payload ? { ...user, isFollowing: false } : user
//         );
//       })
//       .addCase(unfollowUser.rejected, (state, action) => {
//         state.followStatus = 'failed';
//         state.error = action.payload;
//       });
//   },
// });

// export const { resetSuggestions } = suggestedSlice.actions;
// export default suggestedSlice.reducer;