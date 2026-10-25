import React from "react";
import { Link } from "react-router-dom";
function Navebar() {
  return (
    <header>
      <div className="container">
        <Link to="/">
          <h1>Home</h1>
        </Link>
      </div>
    </header>
  );
}

export default Navebar;
