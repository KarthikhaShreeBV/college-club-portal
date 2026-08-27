import { useState } from "react";
import { useParams } from "react-router-dom";
import clubs from "../data/clubs";
import { useClub } from "../context/ClubContext";

function ClubDetails() {
  const { id } = useParams();

  const club = clubs.find((club) => club.id === Number(id));

  const { joinedClubs, joinClub, leaveClub } = useClub();

  const [message, setMessage] = useState("");

  if (!club) {
    return (
      <div className="page-container">
        <div className="empty-card">
          <h1>Club not found</h1>
          <p>The club you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  const joined = joinedClubs.includes(club.id);

  return (
    <div className="page-container">
      <div className="details-card">
        <h1>{club.name}</h1>

        <p>
          <strong>Category:</strong> {club.category}
        </p>

        <p className="club-description">
          {club.description}
        </p>

        <p>
          <strong>Members:</strong> {club.members}
        </p>

        <p>
          <strong>Meeting Day:</strong> {club.meetingDay}
        </p>

        <p>
          <strong>Meeting Time:</strong> {club.meetingTime}
        </p>

        <p>
          <strong>Location:</strong> {club.location}
        </p>

        <button
          onClick={() => {
            if (joined) {
              leaveClub(club.id);
              setMessage("You have left the club.");
            } else {
              joinClub(club.id);
              setMessage(
                "You have successfully joined the club!"
              );
            }
          }}
        >
          {joined ? "Leave Club" : "Join Club"}
        </button>

        {message && (
          <p className="success-message">{message}</p>
        )}
      </div>
    </div>
  );
}

export default ClubDetails;