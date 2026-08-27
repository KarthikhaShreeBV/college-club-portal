import { createContext, useContext, useEffect, useState } from "react";

const ClubContext = createContext();

export function ClubProvider({ children }) {
  const [joinedClubs, setJoinedClubs] = useState(() => {
  const savedClubs = localStorage.getItem("joinedClubs");

  return savedClubs ? JSON.parse(savedClubs) : [];
});

useEffect(() => {
  localStorage.setItem("joinedClubs", JSON.stringify(joinedClubs));
}, [joinedClubs]);

  const joinClub = (clubId) => {
    setJoinedClubs((currentClubs) => {
      if (currentClubs.includes(clubId)) {
        return currentClubs;
      }

      return [...currentClubs, clubId];
    });
  };

  const leaveClub = (clubId) => {
    setJoinedClubs((currentClubs) =>
      currentClubs.filter((id) => id !== clubId)
    );
  };

  return (
    <ClubContext.Provider
      value={{ joinedClubs, joinClub, leaveClub }}
    >
      {children}
    </ClubContext.Provider>
  );
}

export function useClub() {
  return useContext(ClubContext);
}