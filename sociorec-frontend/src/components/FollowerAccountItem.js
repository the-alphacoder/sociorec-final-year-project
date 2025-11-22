

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Hashicon } from "@emeraldpay/hashicon-react";
import { getProfileId } from "../feature/checkProfile/checkProfileSlice";
import { followAccount } from "../feature/followingAccounts/followingAccountSlice";
import { Button } from "react-bootstrap";
import { RiCheckFill, RiUserFollowFill } from "react-icons/ri";

function FollowerAccountItem(props) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const storeFollowingAccounts = useSelector(
    (state) => state.followingAccountReducer.followingAccounts
  );

  const [followButtonTitle, setFollowButtonTitle] = useState("Follow");
  const [tickIconStatus, setTickIconStatus] = useState(false);

  function handleFollowButtonClick() {
    dispatch(
      followAccount({
        followedId: props.id,
        followerId: localStorage.getItem("psnUserId"),
      })
    );
    setFollowButtonTitle("Followed");
    setTickIconStatus(true);
  }

  function handleClick() {
    navigate(`/newsfeed/profile/${props.id}`);
  }

  useEffect(() => {
    if (storeFollowingAccounts !== null) {
      for (let i = 0; i < storeFollowingAccounts.length; i++) {
        if (storeFollowingAccounts[i].id === props.id) {
          setTickIconStatus(true);
          setFollowButtonTitle("Followed");
        }
      }
    }
  }, [storeFollowingAccounts, props.id]);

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
          variant={tickIconStatus ? "primary" : "success"}
          onClick={handleFollowButtonClick}
          disabled={tickIconStatus}
        >
          {followButtonTitle} {tickIconStatus ? <RiCheckFill /> : <RiUserFollowFill />}
        </Button>
      </div>
    </div>
  );
}

export default FollowerAccountItem;