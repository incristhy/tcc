function SlotReel({ simbolo, girando, ganhou }) {
  return (
    <div
      className={`reel 
        ${girando ? "spinning" : ""} 
        ${ganhou ? "win" : ""}`}
    >
      {simbolo}
    </div>
  );
}

export default SlotReel;