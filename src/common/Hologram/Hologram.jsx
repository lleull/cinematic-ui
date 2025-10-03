// App.jsx or your main component
import React from "react";
import SphereScan from "../../utils/Scan3d";
import "../../App.css";

function Hologram() {
  return (
    <div>
      <div className="animation-wrapper">
        <SphereScan containerId="sphere-scan-1" />
      </div>
    </div>
  );
}

export default Hologram;
