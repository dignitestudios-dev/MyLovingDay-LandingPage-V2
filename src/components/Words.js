// A heading split into words so each can rise into place in turn.
export default function Words({ text }) {
  return text.split(" ").map((word, i) => (
    <span key={i} className="word" style={{ "--w-i": i }}>
      <span>{word}</span>{" "}
    </span>
  ));
}
