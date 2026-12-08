import catMascot from '../assets/cat-mascot.jpg';

export function UserProfileHeader({ userName }) {
  return (
    <header className="profile-header">
      <div className="profile-mascot-frame">
        <img
          src={catMascot}
          alt="English Buddy mascot"
          className="profile-mascot-img"
        />
      </div>
      <h1 className="profile-username">{userName}</h1>
    </header>
  );
}
