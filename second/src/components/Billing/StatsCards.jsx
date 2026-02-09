export default function StatsCards() {
  const stats = [
    { title: "Total Revenue", value: "₹12.8L" },
    { title: "Outstanding Amount", value: "₹2.1L" },
    { title: "Invoices This Month", value: "34" },
    { title: "Overdue Invoices", value: "5" },
  ];

  return (
    <section className="stats">
      {stats.map((stat, index) => (
        <div key={index} className="card">
          <h3>{stat.title}</h3>
          <p>{stat.value}</p>
        </div>
      ))}
    </section>
  );
}
