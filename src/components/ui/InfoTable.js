export default function InfoTable({ title, items }) {
  return (
    <>
      <h2>{title}</h2>
      <table>
        <tbody>
          {items.map(([label, value]) => (
            <tr key={label}>
              <td>{label}</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
