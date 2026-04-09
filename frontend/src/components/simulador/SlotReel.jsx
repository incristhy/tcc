function SlotReel({ simbolo, girando, ganhou }) {
  return (
    <div className="reel-wrapper">
      <div
        className={`reel 
          ${girando ? "spinning" : ""} 
          ${ganhou ? "win-glow" : ""}`}
      >
        <span className="simbolo-text">{simbolo}</span>
      </div>
      {/* O reflexo de vidro para dar realismo */}
      <div className="reel-overlay"></div>
    </div>
  );
}

export default SlotReel;