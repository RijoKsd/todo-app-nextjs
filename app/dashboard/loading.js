export default function DashboardLoading() {
  return (
    <div className="dashboard-container">
      <nav className="nav">
        <h2 style={{ fontWeight: 700 }}>My Tasks</h2>
        <div className="skeleton" style={{ width: '60px', height: '24px' }}></div>
      </nav>

      <div className="add-todo-form">
        <div className="skeleton" style={{ flex: 1, height: '42px', borderRadius: '8px' }}></div>
        <div className="skeleton" style={{ width: '70px', height: '42px', borderRadius: '8px' }}></div>
      </div>

      <div className="loading-container">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="skeleton skeleton-item"></div>
        ))}
      </div>
    </div>
  );
}
