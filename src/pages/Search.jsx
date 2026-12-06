
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../services/API";
import VideoCard from "../components/VideoCard";
import Loader from "../components/Loader";

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSearchVideos = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/search", {
        params: {
          part: "snippet",
          q: query,
          type: "video",
          maxResults: 20
        }
      });

      setVideos(response.data.items);
    } catch (error) {
      setError("Failed to fetch search results");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query) {
      fetchSearchVideos();
    }
  }, [query]);

  return (
    <div className="search-page">
      <h2>Search Results: {query}</h2>

      {loading ? (
        <Loader />
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div className="video-container">
          {videos.map((video) => (
            <VideoCard key={video.id.videoId} video={video} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
