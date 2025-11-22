



import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSuggestedUsers } from '../feature/suggested/suggestedSlice';
import { followAccount } from "../feature/followingAccounts/followingAccountSlice";
import { useNavigate } from 'react-router-dom';
import { Hashicon } from "@emeraldpay/hashicon-react";
import { Spinner, Toast, ToastContainer } from "react-bootstrap";
import { RiCheckFill } from "react-icons/ri";

function SuggestedPeople() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const suggestedUsers = useSelector((state) => state.suggestedReducer.suggestedUsers);
  const loading = useSelector((state) => state.suggestedReducer.loading);
  const error = useSelector((state) => state.suggestedReducer.error);

  const [followLoadingIds, setFollowLoadingIds] = useState([]);
  const [followedIds, setFollowedIds] = useState([]);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const userId = localStorage.getItem("psnUserId");
    if (userId) {
      dispatch(fetchSuggestedUsers(userId));
    }
  }, [dispatch]);

  const handleFollow = (followedId) => {
    setFollowLoadingIds(prev => [...prev, followedId]);

    dispatch(followAccount({
      followedId: followedId,
      followerId: localStorage.getItem("psnUserId")
    }))
    .then(() => {
      setFollowLoadingIds(prev => prev.filter(id => id !== followedId));
      setFollowedIds(prev => [...prev, followedId]);
      setShowToast(true);
      dispatch(fetchSuggestedUsers(localStorage.getItem("psnUserId"))); 
    })
    .catch(() => {
      setFollowLoadingIds(prev => prev.filter(id => id !== followedId));
    });
  };

  const handleProfileClick = (userId) => {
    navigate(`/newsfeed/profile/${userId}`);
  };

  if (loading) {
    return <div>Loading suggestions...</div>;
  }

  if (error) {
    return <div>Error loading suggestions: {error.message}</div>;
  }

  return (
    <div className="border p-3 rounded shadow mt-3">
      <h4>People You May Know</h4>
      {suggestedUsers && suggestedUsers.length > 0 ? (
        suggestedUsers.map(user => {
          const isFollowing = followedIds.includes(user.id);
          const isLoading = followLoadingIds.includes(user.id);

          return (
            <div key={user.id} className="d-flex align-items-center my-3">
              <div
                style={{ cursor: "pointer" }}
                onClick={() => handleProfileClick(user.id)}
              >
                <Hashicon value={user.id} size={40} />
              </div>

              <div
                className="ms-2 flex-grow-1 fw-bold"
                style={{ cursor: "pointer" }}
                onClick={() => handleProfileClick(user.id)}
              >
                {user.firstName} {user.lastName}
              </div>

              <button
                className={`btn btn-${isFollowing ? 'primary' : 'success'} btn-sm`}
                onClick={() => handleFollow(user.id)}
                disabled={isFollowing || isLoading}
              >
                {isLoading ? (
                  <Spinner animation="border" size="sm" />
                ) : isFollowing ? (
                  <>
                    Followed <RiCheckFill />
                  </>
                ) : (
                  "Follow"
                )}
              </button>
            </div>
          );
        })
      ) : (
        <div>No suggestions available.</div>
      )}

      <ToastContainer position="bottom-center" className="mb-4">
        <Toast 
          bg="success" 
          show={showToast} 
          delay={2000} 
          autohide 
          onClose={() => setShowToast(false)}
        >
          <Toast.Body className="text-white text-center">
            Followed Successfully! ✅
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </div>
  );
}

export default SuggestedPeople;
