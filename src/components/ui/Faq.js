export default function Faq({ title, items }) {
  return (
    <>
      <h2>{title}</h2>
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </>
  );
}
