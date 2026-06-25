function ProfileCard() {
  return (
    <div className="profile-card">
      <img
        src="/profile.jpg"
        alt="Maurica Bellaphant"
        className="profile-image"
      />

      <h3>Maurica Bellaphant</h3>
      <p>Software Developer with AI</p>

      <div className="profile-badges">
        <span>React</span>
        <span>TypeScript</span>
        <span>Node.js</span>
        <span>AI</span>
      </div>
    </div>
  );
}

export default ProfileCard;