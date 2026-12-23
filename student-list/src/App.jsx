function App() {

  const subjects = ["python", "java", "react", "HTML", "CSS"];

  return (
    <div>
      <h1>Subject List</h1>

      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>
            {subject}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
