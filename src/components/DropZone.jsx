function DropZone({ onDrop }) {
  const handleDrop = (e) => {
    e.preventDefault();
    const color = e.dataTransfer.getData("color");
    onDrop(color);
  };

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="drop-zone"
    >
      Drop 2 colors here to mix
    </div>
  );
}

export default DropZone;

