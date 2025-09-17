import { useState, useEffect } from "react";
import ColorButton from "./components/ColorButton";
import "./index.css";

function App() {
  const presetColors = ["#FF5733", "#33FF57", "#3357FF", "#FF33A6", "#FF8C33", "#33FFF0", "#A633FF"];
  const [color1, setColor1] = useState("#FF0000");
  const [color2, setColor2] = useState("#0000FF");
  const [angle, setAngle] = useState(90);
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState([]);

  // Load dark mode and favorites from localStorage
  useEffect(() => {
    const savedDark = localStorage.getItem("darkMode");
    const savedFavs = JSON.parse(localStorage.getItem("favorites"));
    if (savedDark) setDarkMode(savedDark === "true");
    if (savedFavs) setFavorites(savedFavs);
  }, []);

  const currentGradient = `linear-gradient(${angle}deg, ${color1}, ${color2})`;

  const handleRandomColor = (setter) => {
    const randomColor = presetColors[Math.floor(Math.random() * presetColors.length)];
    setter(randomColor);
  };

  const handleCopyGradient = () => {
    navigator.clipboard.writeText(currentGradient);
    alert(`Gradient copied: ${currentGradient}`);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    localStorage.setItem("darkMode", !darkMode);
  };

  const saveFavorite = () => {
    if (favorites.includes(currentGradient)) return;
    const newFavs = [...favorites, currentGradient];
    setFavorites(newFavs);
    localStorage.setItem("favorites", JSON.stringify(newFavs));
  };

  const applyFavorite = (gradient) => {
    // Extract angle and colors from gradient string
    const regex = /linear-gradient\((\d+)deg, (#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3}), (#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3})\)/;
    const match = gradient.match(regex);
    if (match) {
      setAngle(Number(match[1]));
      setColor1(match[2]);
      setColor2(match[3]);
    }
  };

  return (
    <div
      className="App"
      style={{
        background: currentGradient,
        color: darkMode ? "#fff" : "#000",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.3s",
        padding: "20px",
      }}
    >
      <h1>🎨 Gradient Picker with Favorites</h1>

      {/* Color 1 */}
      <div style={{ marginBottom: "15px" }}>
        <h3>Color 1</h3>
        {presetColors.map((color) => (
          <ColorButton key={color} color={color} onClick={() => setColor1(color)} />
        ))}
        <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} style={{ marginLeft: "10px" }} />
        <button onClick={() => handleRandomColor(setColor1)} className="action-btn">Random</button>
      </div>

      {/* Color 2 */}
      <div style={{ marginBottom: "15px" }}>
        <h3>Color 2</h3>
        {presetColors.map((color) => (
          <ColorButton key={color} color={color} onClick={() => setColor2(color)} />
        ))}
        <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} style={{ marginLeft: "10px" }} />
        <button onClick={() => handleRandomColor(setColor2)} className="action-btn">Random</button>
      </div>

      {/* Gradient Angle */}
      <div style={{ margin: "15px 0" }}>
        <label>Angle: {angle}°</label>
        <input
          type="range"
          min="0"
          max="360"
          value={angle}
          onChange={(e) => setAngle(e.target.value)}
          style={{ width: "250px", marginLeft: "10px" }}
        />
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: "15px" }}>
        <button onClick={handleCopyGradient} className="action-btn">Copy Gradient</button>
        <button onClick={saveFavorite} className="action-btn">💖 Save Favorite</button>
        <button onClick={toggleDarkMode} className="action-btn">{darkMode ? "Light Mode" : "Dark Mode"}</button>
      </div>

      {/* Favorite Gradients */}
      {favorites.length > 0 && (
        <div style={{ marginTop: "20px" }}>
          <h3>Favorites:</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {favorites.map((grad, idx) => (
              <div
                key={idx}
                onClick={() => applyFavorite(grad)}
                style={{
                  background: grad,
                  width: "50px",
                  height: "50px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  border: "2px solid #fff",
                }}
                title={grad}
              />
            ))}
          </div>
        </div>
      )}

      <p>Current Gradient: <strong>{currentGradient}</strong></p>
    </div>
  );
}

export default App;
