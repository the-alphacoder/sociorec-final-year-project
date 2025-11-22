

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Hashicon } from "@emeraldpay/hashicon-react";
import { unfollowAccount } from "../feature/followingAccounts/followingAccountSlice";
import { Button } from "react-bootstrap";
import { RiCheckFill, RiDeleteBin6Line } from "react-icons/ri";

function FollowingAccountItem(props) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [followButtonTitle, setFollowButtonTitle] = useState("Unfollow");
  const [tickIconStatus, setTickIconStatus] = useState(false);

  function handleFollowButtonClick() {
    dispatch(
      unfollowAccount({
        followedId: props.id,
        followerId: localStorage.getItem("psnUserId"),
      })
    );
    setFollowButtonTitle("Unfollowed");
    setTickIconStatus(true);
  }

  function handleClick() {
    navigate(`/newsfeed/profile/${props.id}`);
  }

  return (
    <div className="d-flex align-items-center my-5">
      <div onClick={handleClick} style={{ cursor: 'pointer' }}>
        <Hashicon value={props.id} size={50} />
      </div>
      <div className="mx-3 fw-bold" onClick={handleClick} style={{ cursor: 'pointer' }}>
        {props.firstName + " " + props.lastName}
      </div>
      <div>
        <Button
          variant={tickIconStatus ? "danger" : "success"}
          onClick={handleFollowButtonClick}
        >
          {followButtonTitle} {tickIconStatus ? <RiCheckFill /> : <RiDeleteBin6Line />}
        </Button>
      </div>
    </div>
  );
}

export default FollowingAccountItem;
