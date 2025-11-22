

import React, { useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import { Button, Col, Container, Nav, Navbar, Row } from "react-bootstrap";
import logo from "./assets/srsl.png";
import SuggestedPeople from './SuggestedPeople'; // 👈 Right Sidebar 
import {
  RiNewspaperLine,
  RiRadarLine,
  RiBaseStationLine,
  RiFolderUserLine,
  RiLogoutBoxLine,
  RiUserSearchLine,
} from "react-icons/ri";
import styles from "./styles/NewsFeed.module.css";

function NewsFeed() {
  const navigate = useNavigate();

  // Function for navigating to all user accounts
  function handleClick() {
    navigate("/newsfeed/allaccounts");
  }

  // Function to handle sign out
  function handleSignOut() {
    localStorage.clear();
    navigate("/");
  }

  useEffect(() => {
    if (localStorage.getItem("psnToken") === null) {
      navigate("/unauthorized");
    }
  }, [navigate]);

  return (
    <Container fluid className="pt-3">
      <Row className="mb-3">
        <Col md={4}>
          <Row className="justify-content-center align-items-center">
            <Col md="auto" className="text-sm-start text-center mb-sm-0 mb-3">
              <img src={logo} width="355" alt="logo" />
            </Col>
            <Col className="text-sm-start text-center text-success mb-sm-0 mb-3">
              <h1></h1>
            </Col>
          </Row>
        </Col>
        <Col md={8}>
          <div className="d-flex justify-content-center align-items-center w-100 h-100">
            <Button variant="success" onClick={handleClick}>
              <RiUserSearchLine /> Search User Accounts
            </Button>
          </div>
        </Col>
      </Row>

      <Row>
        {/* Sidebar */}
        <Col md={3}>
          <Navbar bg="light" expand="lg" className="mb-3 mb-sm-0">
            <Container className={styles.navbarContainer}>
              <Navbar.Toggle aria-controls="basic-navbar-nav" />
              <Navbar.Collapse>
                <Nav className={styles.navContainer}>
                  <ul className="list-group">
                    <Nav.Link as={Link} to="" className="text-decoration-none">
                      <li className="list-group-item fs-5 py-3 text-success shadow">
                        <RiNewspaperLine /> Postfeed
                      </li>
                    </Nav.Link>
                    <Nav.Link as={Link} to="following" className="text-decoration-none">
                      <li className="list-group-item fs-5 py-3 text-success shadow">
                        <RiRadarLine /> Following
                      </li>
                    </Nav.Link>
                    <Nav.Link as={Link} to="follower" className="text-decoration-none">
                      <li className="list-group-item fs-5 py-3 text-success shadow">
                        <RiBaseStationLine /> Followers
                      </li>
                    </Nav.Link>
                    <Nav.Link as={Link} to="myprofile" className="text-decoration-none">
                      <li className="list-group-item fs-5 py-3 text-success shadow">
                        <RiFolderUserLine /> My Posts
                      </li>
                    </Nav.Link>
                    <Nav.Link onClick={handleSignOut}>
                      <li className={`list-group-item fs-5 py-3 text-success shadow ${styles.signOutButton}`}>
                        <RiLogoutBoxLine /> Sign Out
                      </li>
                    </Nav.Link>
                  </ul>
                </Nav>
              </Navbar.Collapse>
            </Container>
          </Navbar>
        </Col>

        {/* Center Outlet */}
        <Col md={6}>
          <Outlet />
        </Col>

        {/* Right Side Suggested People */}
        <Col md={3}>
          <SuggestedPeople />
        </Col>
      </Row>
    </Container>
  );
}

export default NewsFeed;
