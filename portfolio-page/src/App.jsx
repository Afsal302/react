function App() {
  const name = "Afsal";
  const age = 21;
  const quli = `b.tech`;
  const hobbies = ["Playing Football", "Learning Programming", "Listening to Music"];
  return (
    <div className="container">
      <div className="profilecard">
        <h1 className="so">My Profile</h1>
        <h1 className="soo">{name}</h1>
        <h2>My age is :{age}</h2>
        <h2> qualification :{quli}</h2>
        <h3>My Hobbies</h3>

        <ul>
          {hobbies.map((hobby, index) => (
            <li key={index}>{hobby}</li>
          ))}
        </ul>

      </div>
    </div>
  );

}
export default App;