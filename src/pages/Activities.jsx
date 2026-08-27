import activities from "../data/activities";

function Activities() {
  return (
    <div className="page-container">
      <h1>Activities</h1>

      <div>
        {activities.map((activity) => (
          <div className="card" key={activity.id}>
            <h2>{activity.title}</h2>

            <p>
              <strong>Club:</strong> {activity.club}
            </p>

            <p>
              <strong>Date:</strong> {activity.date}
            </p>

            <p>
              <strong>Location:</strong> {activity.location}
            </p>

            <p>{activity.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Activities;