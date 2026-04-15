interface Column {
  header: string;
  accessor: string;
  render?: (row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  title?: string;
}

const DataTable = ({ columns, data, title }: DataTableProps) => {
  return (
    <div className="glass-card p-6 w-full">
      {title && (
        <h2 className="text-xl font-semibold mb-6 font-heading">{title}</h2>
      )}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {columns.map((col, i) => (
                <th
                  key={i}
                  className="text-left text-xs text-text-secondary uppercase tracking-[0.05em] py-3 px-2 border-b border-border-color"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="group">
                {columns.map((col, j) => (
                  <td
                    key={j}
                    className="py-4 px-2 text-sm border-b border-[rgba(255,255,255,0.02)] text-text-primary group-last:border-b-0 group-hover:bg-[rgba(255,255,255,0.01)]"
                  >
                    {col.render ? col.render(row) : row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
