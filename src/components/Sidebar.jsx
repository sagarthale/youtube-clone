
import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaHome,
  FaFire,
  FaPlay,
  FaHistory,
  FaThumbsUp,
  FaClock
} from "react-icons/fa";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="sidebar">

      <div
        className="sidebar-item"
        onClick={() => navigate("/")}
      >
        <FaHome />
        <span>Home</span>
      </div>

      <div
  className="sidebar-item"
  onClick={() => navigate("/trending")}
>
  <FaFire />
  <span>Trending</span>
</div>
     <div
  className="sidebar-item"
  onClick={() => navigate("/subscriptions")}
>
  <FaPlay />
  <span>Subscriptions</span>
</div>
      <hr />

      <div
  className="sidebar-item"
  onClick={() => navigate("/history")}
>
  <FaHistory />
  <span>History</span>
</div>
     <div
  className="sidebar-item"
  onClick={() => navigate("/watch-later")}
>
  <FaClock />
  <span>Watch Later</span>
</div>

      <div
  className="sidebar-item"
  onClick={() => navigate("/liked-videos")}
>
  <FaThumbsUp />
  <span>Liked Videos</span>
</div>

    </div>
  );
};

export default Sidebar;
