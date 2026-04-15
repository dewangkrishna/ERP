import DataTable from "@/components/DataTable";
import styles from "./page.module.css";

export default function PayrollPage() {
  const columns = [
    { header: "Employee", accessor: "name" },
    { header: "Days Worked", accessor: "days" },
    { header: "Base Pay", accessor: "base", render: (row: any) => `$${row.base.toLocaleString()}` },
    { header: "OT Hours", accessor: "ot" },
    { 
      header: "Total Payable", 
      accessor: "total", 
      render: (row: any) => <strong className={styles.payable}>${row.total.toLocaleString()}</strong> 
    },
    { 
      header: "Status", 
      accessor: "status",
      render: (row: any) => (
        <span className={`status-badge status-${row.status.toLowerCase()}`}>
          {row.status}
        </span>
      )
    }
  ];

  const payrollData = [
    { name: "Robert Miller", days: 22, base: 4500, ot: 12, total: 5100, status: "Paid" },
    { name: "Samuel Chen", days: 20, base: 5200, ot: 5, total: 5450, status: "Paid" },
    { name: "David Goggins", days: 25, base: 3000, ot: 40, total: 4200, status: "Pending" },
    { name: "Alex Thompson", days: 18, base: 3800, ot: 0, total: 3800, status: "Processing" },
    { name: "Maria Garcia", days: 21, base: 6000, ot: 8, total: 6400, status: "Paid" },
  ];

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className="gradient-text">Salary & Payroll</h1>
          <p className={styles.subtitle}>Compensation management and disbursement tracking</p>
        </div>
        <div className={styles.summaryBox}>
          <div className={styles.summaryItem}>
            <span>Total Payout</span>
            <h3>$24,950</h3>
          </div>
          <button className={styles.primaryBtn}>Process Batch</button>
        </div>
      </header>

      <div className={styles.filters}>
        <div className={styles.periodPicker}>
          <span className={styles.dot}></span>
          Current Period: <strong>April 01 - April 30, 2026</strong>
        </div>
        <button className={styles.secondaryBtn}>Download Reports</button>
      </div>

      <DataTable columns={columns} data={payrollData} />
    </div>
  );
}
