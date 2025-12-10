export default function Profile({ user }) {
  return (
    <div className="card p-3">
      <img
        src={user.avatar_url}
        alt="avatar"
        width="80"
        className="rounded-circle mb-3"
      />

      <h3>{user.name ? user.name : user.login}</h3>

      <p>{user.bio ? user.bio : "Aucune biographie."}</p>

      <p>Repos publics : {user.public_repos}</p>
      <p>Followers : {user.followers}</p>
      <p>Following : {user.following}</p>

      <a
        className="btn btn-primary btn-sm mt-2"
        href={user.html_url}
        target="_blank"
      >
        Voir le profil GitHub
      </a>
    </div>
  );
}
