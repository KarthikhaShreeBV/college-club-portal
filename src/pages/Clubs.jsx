import { Link } from "react-router-dom";
import clubs from "../data/clubs";

function Clubs() {
  return (
    <div className="page-container">
      <h1>College Clubs</h1>

      <div>
        {clubs.map((club) => (
          <div className="card" key={club.id}>
            <h2>{club.name}</h2>

            <p>{club.description}</p>

            <p>
              <strong>Category:</strong> {club.category}
            </p>

            <Link to={`/clubs/${club.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Clubs;