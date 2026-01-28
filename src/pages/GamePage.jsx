import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import ColorShape from "../components/ColorShape";
import ColorSlider from "../components/ColorSlider";
import DropZone from "../components/DropZone";
import "../styles/GamePage.css";

function GamePage() {
  const navigate = useNavigate();
  const [selectedColors, setSelectedColors] = useState([]);
  const [rgb, setRgb] = useState({ red: 0, green: 0, blue: 0 });

  const handleDrop = (color) => {
    if (selectedColors.length < 2 && !selectedColors.includes(color)) {
      setSelectedColors([...selectedColors, color]);
    }
  };

  const handleMix = () => {
    navigate("/result", { state: rgb });
  };

  return (
    <div className="game-page">
      <Header />

      <div className="game-board">
        <div className="shapes-row">
          <div className="shape-slider">
            <ColorShape color="red" shape="circle" />
            <ColorSlider
              value={rgb.red}
              disabled={!selectedColors.includes("red")}
              onChange={(value) => setRgb({ ...rgb, red: value })}
            />
          </div>

          <div className="shape-slider">
            <ColorShape color="green" shape="triangle" />
            <ColorSlider
              value={rgb.green}
              disabled={!selectedColors.includes("green")}
              onChange={(value) => setRgb({ ...rgb, green: value })}
            />
          </div>

          <div className="shape-slider">
            <ColorShape color="blue" shape="square" />
            <ColorSlider
              value={rgb.blue}
              disabled={!selectedColors.includes("blue")}
              onChange={(value) => setRgb({ ...rgb, blue: value })}
            />
          </div>
        </div>

        <DropZone onDrop={handleDrop} />

        <button
          className="mix-btn"
          onClick={handleMix}
          disabled={selectedColors.length !== 2}
        >
          Mix
        </button>
      </div>
    </div>
  );
}

export default GamePage;

