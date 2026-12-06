import React from "react";
import { useNavigate } from "react-router-dom";
import {
  addToWatchLater,
  addToLikedVideos
} from "../Storage";

const VideoCard = ({ video }) => {
  const navigate = useNavigate();

  const videoId = video.id.videoId || video.id;

  const handleVideoClick = () => {
    navigate(`/video/${videoId}`);
  };

  const handleWatchLater = (e) => {
    e.stopPropagation();
    addToWatchLater(video);
    alert("Video added to Watch Later");
  };

  const handleLike = (e) => {
    e.stopPropagation();
    addToLikedVideos(video);
    alert("Video added to Liked Videos");
  };

  return (
    <div className="video-card">
      <img
        src={video.snippet.thumbnails.medium.url}
        alt={video.snippet.title}
        onClick={handleVideoClick}
      />

      <h3 onClick={handleVideoClick}>
        {video.snippet.title}
      </h3>

      <p>{video.snippet.channelTitle}</p>

      <button onClick={handleLike}>
        Like
      </button>

      <button onClick={handleWatchLater}>
        Watch Later
      </button>
    </div>
  );
};

export default VideoCard;