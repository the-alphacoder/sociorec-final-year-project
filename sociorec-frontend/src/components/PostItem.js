

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Hashicon } from "@emeraldpay/hashicon-react";
import TimeAgo from "javascript-time-ago";
import en from "javascript-time-ago/locale/en.json";

import { Dropdown, Button, Form, Row, Spinner } from "react-bootstrap";
import {
  RiHeartFill,
  RiHeartLine,
  RiMessage2Fill,
  RiShareForwardFill,
  RiSendPlane2Fill,
  RiMore2Fill,
  RiDeleteBin7Line,
} from "react-icons/ri";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import styles from "./styles/PostItem.module.css";
import {
  insertCommentThunk,
  updateLoveThunk,
  updateShareThunk,
  getFollowingPosts,
  deletePostThunk,
} from "../feature/followingPost/followingPostSlice";
import { getProfilePosts } from "../feature/checkProfile/checkProfileSlice";

function PostItem(props) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [commentStatus, setCommentStatus] = useState(false);
  const [commentContent, setCommentContent] = useState("");
  const [sendButtonDisable, setSendButtonDisable] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const currentUserId = localStorage.getItem("psnUserId");
  const postId = props.postId;

  TimeAgo.addLocale(en);
  const timeAgo = new TimeAgo("en-US");

  const handleLoveClick = () => {
    dispatch(updateLoveThunk({ postId, currentUserId }))
      .then(() => dispatch(getFollowingPosts()));
  };

  const handleShareClick = () => {
    dispatch(updateShareThunk({ postId, currentUserId }))
      .then(() => dispatch(getFollowingPosts()));
  };

  const handleCommentButtonClick = () => {
    setCommentStatus(!commentStatus);
  };

  const handleCommentContentChange = (e) => {
    setCommentContent(e.target.value);
    setSendButtonDisable(!(e.target.value.length > 0 && e.target.value.length <= 100));
  };

  const sendComment = () => {
    dispatch(insertCommentThunk({ postId, commentContent }))
      .then(() => dispatch(getFollowingPosts()));
    setCommentContent("");
    setSendButtonDisable(true);
  };

  const handleDeletePost = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setDeleting(true);
      dispatch(deletePostThunk(postId))
        .then((res) => {
          if (res.payload && res.payload.status === "success") {
            dispatch(getProfilePosts(localStorage.getItem("psnUserId")));
            toast.success("Post deleted successfully!");
          } else {
            toast.error("Failed to delete post!");
          }
        })
        .catch(() => toast.error("Error deleting post!"))
        .finally(() => setDeleting(false));
    }
  };

  return (
    <div className="border shadow rounded-3 border-primary p-3 mt-3">
      <Row>
        {/* Header Section */}
        <div className="d-flex align-items-center mb-3 justify-content-between">
          <div className="d-flex align-items-center">
            <div className="mx-3">
              <Hashicon value={props.userId} size={50} />
            </div>
            <div className="d-flex flex-column">
              <div className="fw-bold">{props.firstName + " " + props.lastName}</div>
              <div className="text-secondary">{timeAgo.format(new Date(props.postDate).getTime())}</div>
            </div>
          </div>

          {/* 3-dots Dropdown */}
          {props.userId === currentUserId && (
            <Dropdown className={styles.dropdownMenu}>
              <Dropdown.Toggle variant="light" size="sm" className={styles.dropdownToggle}>
                <RiMore2Fill size={24} />
              </Dropdown.Toggle>
              <Dropdown.Menu align="end">
                <Dropdown.Item onClick={handleShareClick}>
                  <RiShareForwardFill className="me-2" /> Repost
                </Dropdown.Item>
                <Dropdown.Item onClick={handleDeletePost} disabled={deleting}>
                  {deleting ? (
                    <Spinner animation="border" size="sm" />
                  ) : (
                    <>
                      <RiDeleteBin7Line  className="me-2" /> Delete
                    </>
                  )}
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          )}
        </div>

        {/* Post Content */}
        <div className="mx-3">
          <p>{props.content}</p>
          {props.image && (
            <div className="d-flex justify-content-center align-items-center mb-3">
              <img src={props.image} alt="Post" style={{ maxWidth: "100%" }} />
            </div>
          )}
        </div>

        {/* Post Actions (Love, Comment, Share) */}
        <div className="d-flex justify-content-center align-items-center">
          <div className="mx-3">
            <span
              className={`${styles.loveButton} mx-1 fs-4`}
              onClick={handleLoveClick}
            >
              {props.loveList.includes(currentUserId) ? (
                <RiHeartFill className="text-danger" />
              ) : (
                <RiHeartLine className="text-danger" />
              )}
            </span>
            <span>{props.loveList.length || null}</span>
          </div>

          <div className="mx-3">
            <span
              className={`${styles.commentButton} mx-1 fs-4`}
              onClick={handleCommentButtonClick}
            >
              <RiMessage2Fill className="text-primary" />
            </span>
            <span>{props.commentList.length || null}</span>
          </div>

          <div className="mx-3">
            <span
              className={`${styles.shareButton} mx-1 fs-4`}
              onClick={handleShareClick}
            >
              <RiShareForwardFill className="text-success" />
            </span>
            <span>{props.shareList.length || null}</span>
          </div>
        </div>

        {/* Comment Section */}
        {commentStatus && (
          <div className="mt-3">
            <div className="d-flex align-items-center">
              <Form className="w-100 mx-1">
                <Form.Group>
                  <Form.Control
                    type="text"
                    placeholder="Write a comment..."
                    value={commentContent}
                    onChange={handleCommentContentChange}
                  />
                </Form.Group>
              </Form>
              <span className="mx-1">{commentContent.length}/100</span>
              <div className="ms-auto">
                <Button
                  variant="success"
                  className="p-1"
                  disabled={sendButtonDisable}
                  onClick={sendComment}
                >
                  <RiSendPlane2Fill className="fs-4" />
                </Button>
              </div>
            </div>

            {/* Render Comments */}
            {props.commentList.map((commentItem, index) => (
              <div key={index} className="border rounded border-info my-3 px-2 pb-2">
                <div className="d-flex align-items-center my-2">
                  <div className="me-auto mx-1">
                    <Hashicon value={commentItem.userId} size={30} />
                  </div>
                  <div className="w-100 mx-1 fw-bold">
                    <span>{commentItem.userFullname}</span>
                  </div>
                </div>
                <div>{commentItem.content}</div>
              </div>
            ))}
          </div>
        )}
      </Row>
    </div>
  );
}

export default PostItem;
