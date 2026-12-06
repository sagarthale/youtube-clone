import React, { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";
import {
  getLikedVideos,
  removeFromLikedVideos
} from "../Storage";
const LikedVideos = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    setVideos(getLikedVideos());
  }, []);

  const handleRemove = (videoId) => {
    removeFromLikedVideos(videoId);

    const updatedVideos = getLikedVideos();
    setVideos(updatedVideos);
  };

  return (
    <div>
      <h2>Liked Videos</h2>

      {videos.length === 0 ? (
        <p>No liked videos yet.</p>
      ) : (
        <div className="video-container">
          {videos.map((video) => {
            const videoId = video.id.videoId || video.id;

            return (
              <div key={videoId}>
                <VideoCard video={video} />

                <button onClick={() => handleRemove(videoId)}>
                  Unlike
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LikedVideos;