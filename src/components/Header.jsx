import "../styles/Header.css";

function Header({ showBookmark = false }) {
  return (
    <div className="header">
      <h1 className="game-title">Color Craze</h1>

      <div className="user-row">
        <div className="avatar-name">
          <img
            src="https://via.placeholder.com/60"
            alt="avatar"
            className="avatar"
          />
          <div className="name-welcome">
            <p className="name">Player Name</p>
            <p className="welcome">Welcome!</p>
          </div>
        </div>

        <div className="buttons-row">
          <button className="logout">Logout</button>
          {showBookmark && <button className="bookmark">Bookmark</button>}
        </div>
      </div>
    </div>
  );
}

export default Header;
