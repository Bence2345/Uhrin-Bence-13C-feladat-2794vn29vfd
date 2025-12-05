import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=10")
      .then((res) => res.json())
      .then((data) => {
        const usersWithVotes = data.results.map((user) => ({
          ...user,
          votes: 0,
        }));
        setUsers(usersWithVotes);
      });
  }, []);

  const handleVote = (index, delta) => {
    setUsers((prev) =>
      prev.map((user, i) =>
        i === index ? { ...user, votes: user.votes + delta } : user
      )
    );
  };

  return (
    <div className="container">
      <h1>Random User Cards</h1>
      <div className="cards-container">
        {users.map((user, index) => (
          <div key={index} className="card">
            <img src={user.picture.large} alt={user.name.first} />
            <h2>
              {user.name.first} {user.name.last}
            </h2>
            <p>Votes: {user.votes}</p>
            <div className="buttons">
              <button onClick={() => handleVote(index, 1)}>Like 👍</button>
              <button onClick={() => handleVote(index, -1)}>Dislike 👎</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
