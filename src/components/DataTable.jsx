import { EmptyState } from './Feedback';

export default function DataTable({
  columns,
  rows,
  rowKey,
  emptyTitle = 'Belum ada data',
  emptyDescription = 'Data yang ditambahkan akan tampil di sini.',
}) {
  if (!rows.length) {
    return (
      <div className="panel">
        <EmptyState title={emptyTitle} description={emptyDescription} />
      </div>
    );
  }

  return (
    <div className="panel table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
