import React from "react";
import "./Cube.modules.css";

interface CubeProps {
  imageUrl: string;
  size?: number;
  alt?: string;
  complete?: boolean;
  unlocked?: boolean;
}

function Cube({
  imageUrl,
  size = 64,
  alt = "Item",
  complete = false,
  unlocked = false,
}: CubeProps): JSX.Element {
  return (
    <div
      className="cube-wrapper"
      style={{ "--cube-size": `${size}px` } as React.CSSProperties}
    >
      <div className="cube-container" style={{ cursor: !unlocked ? "default" : "pointer" }}>
        <div className="cube-frame">
          <div className="cube-border cube-border-top"  />
          <div className="cube-border cube-border-right" />
          <div className="cube-border cube-border-bottom" />
          <div className="cube-border cube-border-left" />
        </div>
        <div className={complete ? "cube-content-active" : "cube-content"}>
          <img src={imageUrl} alt={alt} className="cube-image" />
        </div>
      </div>
    </div>
  );
}

export default Cube;
