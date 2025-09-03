import React from 'react';

const Card = ({ img, label, onClick }) => {
  return (
    <div className="card" onClick={onClick}>
      <img src={img} alt={label} />
      <p>{label}</p>
    </div>
  );
};

export default Card;
