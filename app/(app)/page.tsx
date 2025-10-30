export default function DashboardPage() {
  return (
    <>
      <section>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>Welcome back</h1>
        <p style={{ maxWidth: 620, opacity: 0.85 }}>
          Start charting ingredients, draft recipes, or plan a new prep sprint. The navigation on
          the left keeps your key flows a single click away.
        </p>
      </section>

      <section
        style={{
          padding: '1.75rem',
          borderRadius: 18,
          border: '1px solid rgba(148, 163, 184, 0.2)',
          background: 'rgba(30, 41, 59, 0.65)',
          boxShadow: '0 25px 45px rgba(15, 23, 42, 0.45)'
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: '0.75rem' }}>Next steps</h2>
        <ul style={{ margin: 0, paddingLeft: '1rem', lineHeight: 1.6 }}>
          <li>Import pantry staples and assign measurement units.</li>
          <li>Draft a couple of recipes to test the flow.</li>
          <li>Schedule your first weekly prep sprint.</li>
        </ul>
      </section>
    </>
  );
}
