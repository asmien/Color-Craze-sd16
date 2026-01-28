function ColorShape({ color, shape }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData("color", color);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      style={{
        width: 60,
        height: 60,
        backgroundColor: color,
        borderRadius: shape === "circle" ? "50%" : "0",
        clipPath:
          shape === "triangle"
            ? "polygon(50% 0%, 0% 100%, 100% 100%)"
            : "none",
      }}
    />
  );
}

export default ColorShape;

