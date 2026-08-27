import { Link } from "react-router-dom";
import clubs from "../data/clubs";
import { useClub } from "../context/ClubContext";

function MyClubs() {
  const { joinedClubs } = useClub();

  const myClubs = clubs.filter((club) =>
    joinedClubs.includes(club.id)
  );

  return (
    <div className="page-container">
      <h1>My Clubs</h1>

      {myClubs.length === 0 ? (
        <div className="empty-card">
          <p>You haven't joined any clubs yet.</p>

          <Link to="/clubs">
            <button>Explore Clubs</button>
          </Link>
        </div>
      ) : (
        <div>
          {myClubs.map((club) => (
            <div className="card" key={club.id}>
              <h2>{club.name}</h2>

              <p>
                <strong>Category:</strong> {club.category}
              </p>

              <p>{club.description}</p>

              <Link to={`/clubs/${club.id}`}>
                <button>View Details</button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyClubs;