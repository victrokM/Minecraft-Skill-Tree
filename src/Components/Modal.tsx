import { createPortal } from "react-dom";

interface Props {
  title: string;
  description: string;
  width?: number;
  position: { left: number; top: number };
}

export default function Modal({ title, description, width = 150, position }: Props) {
  return createPortal(
      <div
        style={{
          position: "fixed",
          width,
          borderRadius: "5px",
          overflow: "hidden",
          border: "1px solid #000",
          background: "#0f0f0f",
          pointerEvents: "none",
          zIndex: 9999,
          top: position.top + 60,
          left: position.left - 110,
          boxShadow: "0 4px 4px #00000040"
        }}
      >
        <div
          style={{
            background: "#006c9a",
            color: "#fff",
            fontWeight: 500,
            padding: 5,
            letterSpacing: "0.3px",
            textShadow: "0 1px 0 rgba(0,0,0,0.4)",
            fontSize: 16,
            borderTop: "2px solid #008cc6",
            borderRight: "2px solid #008cc6",
            borderLeft: "2px solid #008cc6",
          }}
        >
          {title}
        </div>
        <div
          style={{
            padding: 5,
            background: "#212121",
            color: "#00ff26",
            fontSize: 15,
            lineHeight: 1.5,
            borderRight: "2px solid #555",
            borderBottom: "2px solid #555",
            borderLeft: "2px solid #555",
          }}
        >
          {description}
        </div>
      </div>,
      document.body
    )
}
