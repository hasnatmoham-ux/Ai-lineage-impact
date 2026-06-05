type Props = { columns: string[]; rows: Record<string, any>[] };
export default function DataTable({ columns, rows }: Props) {
  return <div className="table-wrap"><table><thead><tr>{columns.map(c => <th key={c}>{c}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{columns.map(c => <td key={c}>{String(row[c] ?? '')}</td>)}</tr>)}</tbody></table></div>;
}
