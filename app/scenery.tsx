export function Florals() {
  return (
    <>
      <img src="/floral.png" alt="" className="floral bottom" />
      <img src="/floral.png" alt="" className="floral top" />
    </>
  );
}

export function Petals() {
  return (
    <div className="petals" aria-hidden>
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${(i * 1.7) % 14}s`, animationDuration: `${10 + (i % 5) * 2}s` }}>
          <img src={`/petal${(i % 3) + 1}.png`} alt="" style={{ width: 12 + (i % 4) * 6, animationDuration: `${2.5 + (i % 4)}s`, filter: i % 5 === 0 ? "blur(1.5px)" : undefined }} />
        </span>
      ))}
    </div>
  );
}
