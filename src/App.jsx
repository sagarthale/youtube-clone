import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Video from "./pages/Video";
import Trending from "./pages/Trending";
import Subscriptions from "./pages/Subscriptions";
import History from "./pages/History";
import WatchLater from "./pages/WatchLater";
import LikedVideos from "./pages/LikeVideos";
import "./App.css";
 
const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="main-layout">
        <Sidebar />

        <div className="page-content">
          <Routes>
            <Route path="/liked-videos" element={<LikedVideos />} />
            <Route path="/watch-later" element={<WatchLater />} />
            <Route path="/History" element={<History />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/video/:id" element={<Video />} />
            <Route path="/trending" element={<Trending />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;

