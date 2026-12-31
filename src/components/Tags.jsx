export default function Tags({ items }) {
  return (
    <div className="tags">
      {items.split(" ").map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
