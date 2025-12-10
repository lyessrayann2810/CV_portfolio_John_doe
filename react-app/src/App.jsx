import { useState } from "react";

export default function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);

  async function handleSearch(e) {
    e.preventDefault();

    if (!username) return;

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      const data = await res.json();
      setUserData(data);
    } catch (error) {
      console.log("Erreur :", error);
    }
  }

  return (
    <main className="container py-4">
      <h1 className="mb-3">Profil GitHub</h1>

      <form onSubmit={handleSearch} className="row g-2 mb-3">
        <div className="col-auto">
          <input
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Nom d’utilisateur GitHub"
          />
        </div>

        <div className="col-auto">
          <button className="btn btn-primary">Rechercher</button>
        </div>
      </form>

      {userData && (
        <div className="card p-3 shadow-sm">
          <img
            src={userData.avatar_url}
            alt=""
            width="100"
            className="rounded-circle mb-3"
          />
          <h2>{userData.name || userData.login}</h2>
          <p>{userData.bio || "Pas de biographie."}</p>
          <p>Repos publics : {userData.public_repos}</p>

          <a
            className="btn btn-outline-primary"
            href={userData.html_url}
            target="_blank"
            rel="noreferrer"
          >
            Voir sur GitHub
          </a>
        </div>
      )}
    </main>
  );
}

