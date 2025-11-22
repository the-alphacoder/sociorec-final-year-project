import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfilePosts, getProfileInfo } from "../feature/checkProfile/checkProfileSlice";
import { useParams } from "react-router-dom"; 
import PostItem from "./PostItem";

function Profile() {
  const dispatch = useDispatch();
  const { id } = useParams(); //  Get userId from URL (dynamic)

  const postList = useSelector((state) => state.checkProfileReducer.postList);
  const userInfo = useSelector((state) => state.checkProfileReducer.profileInfo);

  useEffect(() => {
    if (id) { 
      dispatch(getProfilePosts(id));
      dispatch(getProfileInfo(id));
    }
  }, [id, dispatch]); // Important: depend on id and dispatch

  return (
    <div>
      <h1>Posts of {userInfo?.firstName} {userInfo?.lastName}</h1>
      {postList !== null ? (
        postList.map((postItem) => (
          <PostItem
            key={postItem.id}
            postId={postItem.id}
            userId={postItem.userId}
            firstName={userInfo.firstName}
            lastName={userInfo.lastName}
            content={postItem.content}
            image={postItem.image}
            loveList={postItem.love}
            shareList={postItem.share}
            commentList={postItem.comment}
            postDate={postItem.createdAt}
          />
        ))
      ) : (
        <span>Loading posts...</span>
      )}
    </div>
  );
}

export default Profile;
