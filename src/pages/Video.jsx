
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/API";
import Loader from "../components/Loader";

const Video = () => {
  const { id } = useParams();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchVideo = async () => {
    try {
      const response = await API.get("/videos", {
        params: {
          part: "snippet,statistics",
          id: id
        }
      });

      setVideo(response.data.items[0]);
    } catch (error) {
      setError("Failed to fetch video");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideo();
  }, [id]);

  if (loading) return <Loader />;

  if (error) return <p>{error}</p>;

  if (!video) return <p>Video not found</p>;

  return (
    <div className="video-page">

      <div className="video-player">
        <iframe
          width="100%"
          height="450"
          src={`https://www.youtube.com/embed/${id}`}
          title={video.snippet.title}
          allowFullScreen
        />
      </div>

      <div className="video-description">
        <h3>{video.snippet.title}</h3>

        <p>{video.snippet.channelTitle}</p>

        <p>{video.statistics.viewCount} views</p>

        <p>{video.snippet.description}</p>
      </div>

    </div>
  );
};

export default Video;
