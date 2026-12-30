import "./App.css";

function App() {
  return (
    <>
      <div className="profile-container">
        {/* Main Heading */}
        <h1>Siraj ul Haq</h1>

        {/* Introduction */}
        <p className="introduction">
          Hello! My name is Siraj ul Haq. I am a Computer Science student and
          currently learning React JS. I love learning new technologies and
          developing websites.
        </p>

        {/* Profile Image */}
        <img
          src="https://placehold.co/200x200"
          alt="Profile"
          className="profile-image"
        />

        {/* Skills Section */}
        <h2>My Skills</h2>

        <ul className="skills-list">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React JS</li>
        </ul>

        {/* Footer */}
        <footer className="footer">
          <p>Thank you for visiting my page!</p>
          <p>Created by Siraj ul Haq</p>
        </footer>
      </div>
    </>
  );
}

export default App;
