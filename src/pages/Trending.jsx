import React, { useEffect, useState } from "react";
import API from "../services/API";
import VideoCard from "../components/VideoCard";
import Loader from "../components/Loader";

const Trending = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrendingVideos = async () => {
    try {
      const response = await API.get("/videos", {
        params: {
          part: "snippet,statistics",
          chart: "mostPopular",
          regionCode: "IN",                                   
          maxResults: 20
        }
      });

      setVideos(response.data.items);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrendingVideos();
  }, []);

  return (
    <div>
      <h2>Trending Videos</h2>

      {loading ? (
        <Loader />
      ) : (
        <div className="video-container">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Trending;