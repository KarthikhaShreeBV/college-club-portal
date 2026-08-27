import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <h1>College Club Portal</h1>

        <p>
          Discover clubs, connect with students and participate
          in exciting college activities.
        </p>

        <Link to="/clubs">
          <button>Explore Clubs</button>
        </Link>
      </section>

      <section className="features">
        <h2>Why Join a Club?</h2>

        <div className="feature-container">
          <div className="feature-card">
            <h3>Learn New Skills</h3>
            <p>
              Develop technical, creative and leadership skills
              through club activities.
            </p>
          </div>

          <div className="feature-card">
            <h3>Meet New People</h3>
            <p>
              Connect with students who share similar interests
              and passions.
            </p>
          </div>

          <div className="feature-card">
            <h3>Participate</h3>
            <p>
              Take part in workshops, competitions, events and
              other exciting activities.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;