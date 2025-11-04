 import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Navbar = () => {
  const navigate = useNavigate();  

  const handleSearchClick = () => {
    navigate("/search");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">🎬 Movie Library</Link>
      <div className="ms-auto">
        <button className="btn btn-outline-light" onClick={handleSearchClick}>
          Search
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
