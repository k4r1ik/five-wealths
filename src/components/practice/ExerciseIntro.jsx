export function ExerciseIntro({ title, children }) {
  return (
    <header style={{ marginBottom: 24 }}>
      <h2 className="section">{title}</h2>
      <p className="body" style={{ margin: 0 }}>
        {children}
      </p>
    </header>
  );
}
