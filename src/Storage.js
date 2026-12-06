export const getWatchLater = () => {
  return JSON.parse(localStorage.getItem("watchLater")) || [];
};

export const addToWatchLater = (video) => {
  const videos = getWatchLater();
  const videoId = video.id.videoId || video.id;

  const exists = videos.some(
    (item) => (item.id.videoId || item.id) === videoId
  );

  if (!exists) {
    videos.push(video);
    localStorage.setItem("watchLater", JSON.stringify(videos));
  }
};

export const removeFromWatchLater = (videoId) => {
  const videos = getWatchLater();

  const updatedVideos = videos.filter(
    (video) => (video.id.videoId || video.id) !== videoId
  );

  localStorage.setItem("watchLater", JSON.stringify(updatedVideos));
};

export const getLikedVideos = () => {
  return JSON.parse(localStorage.getItem("likedVideos")) || [];
};

export const addToLikedVideos = (video) => {
  const videos = getLikedVideos();
  const videoId = video.id.videoId || video.id;

  const exists = videos.some(
    (item) => (item.id.videoId || item.id) === videoId
  );

  if (!exists) {
    videos.push(video);
    localStorage.setItem("likedVideos", JSON.stringify(videos));
  }
};

export const removeFromLikedVideos = (videoId) => {
  const videos = getLikedVideos();

  const updatedVideos = videos.filter(
    (video) => (video.id.videoId || video.id) !== videoId
  );

  localStorage.setItem("likedVideos", JSON.stringify(updatedVideos));
};