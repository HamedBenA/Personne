import React from "react";

const Profile = ({ data }) => {
  const { fullName, bio, imgSrc, profession } = data;

  return (
    <div className="profile-card">
      <img src={imgSrc} alt={fullName} className="profile-img" />
      <h2>{fullName}</h2>
      <p>{bio}</p>
      <h4>{profession}</h4>
    </div>
  );
};

export default Profile;
