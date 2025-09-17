function ColorButton({ color, onClick }) {
  return (
    <button
      onClick={() => onClick(color)}
      style={{
        backgroundColor: color,
        color: "#fff",
        border: "none",
        padding: "10px 20px",
        margin: "5px",
        borderRadius: "6px",
        cursor: "pointer",
      }}
    >
      {color}
    </button>
  );
}

export default ColorButton;
