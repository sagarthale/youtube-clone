
import React, { useEffect, useState } from "react";
import API from "../services/API";
import VideoCard from "../components/VideoCard";
import Loader from "../components/Loader";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchVideos = async () => {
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
      setError("Failed to fetch videos");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <div className="home">
      <h2>Recommended Videos</h2>

      {loading ? (
        <Loader />
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div className="video-container">
          {videos.map((video) => (
           <VideoCard key={video.id.videoId || video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
