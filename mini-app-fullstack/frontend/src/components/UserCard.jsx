import React from 'react';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <div className="avatar">
        {/* Generamos una inicial basada en el nombre */}
        {user.name.charAt(0).toUpperCase()}
      </div>
      <div className="info">
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>
    </div>
  );
};

export default UserCard;