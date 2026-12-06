import React, { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";
import { getWatchLater } from "../Storage";

const WatchLater = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    setVideos(getWatchLater());
  }, []);

  const handleRemove = (videoId) => {
    const updatedVideos = videos.filter(
      (video) => (video.id.videoId || video.id) !== videoId
    );

    localStorage.setItem("watchLater", JSON.stringify(updatedVideos));
    setVideos(updatedVideos);
  };

  return (
    <div>
      <h2>Watch Later</h2>

      {videos.length === 0 ? (
        <p>No saved videos yet.</p>
      ) : (
        <div className="video-container">
          {videos.map((video) => (
            <div key={video.id.videoId || video.id}>
              <VideoCard video={video} />

              <button
                onClick={() =>
                  handleRemove(video.id.videoId || video.id)
                }
              >
                Remove from Watch Later
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WatchLater;