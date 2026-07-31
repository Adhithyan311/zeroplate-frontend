import React from "react";
import "./Table.css";

const Table = ({ children, className = "" }) => {
  return (
    <div
      className={`zp-table-container overflow-x-auto ${className}`}
      role="table"
    >
      <table className="zp-table">
        {children}
      </table>
    </div>
  );
};

const TableHeader = ({ children }) => (
  <thead>
    {children}
  </thead>
);

TableHeader.displayName = "TableHeader";

const TableBody = ({ children }) => (
  <tbody>
    {children}
  </tbody>
);

TableBody.displayName = "TableBody";

const TableRow = ({ children, className = "" }) => (
  <tr className={className}>
    {children}
  </tr>
);

TableRow.displayName = "TableRow";

const TableHead = ({ children, className = "" }) => (
  <th className={className}>
    {children}
  </th>
);

TableHead.displayName = "TableHead";

const TableCell = ({ children, className = "" }) => (
  <td className={className}>
    {children}
  </td>
);

TableCell.displayName = "TableCell";

Table.displayName = "Table";

export {
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
};

export default Table;
