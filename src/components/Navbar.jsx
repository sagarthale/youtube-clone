
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBars, FaSearch, FaMicrophone } from "react-icons/fa";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`);
      setSearch("");
    }
  };

  return (
    <div className="navbar">
      <div className="nav-left">
  <FaBars />
  <h2 onClick={() => navigate("/")}>YouTube</h2>
</div>
      <div className="nav-search">
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />

        <button onClick={handleSearch}>
          <FaSearch />
        </button>

        <FaMicrophone />
      </div>

      <div className="nav-right">
        <h3>Sign In</h3>
      </div>
    </div>
  );
};

export default Navbar;
