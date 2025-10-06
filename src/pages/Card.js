import React from 'react';
import './Card.css'; // Assuming your CSS is in Card.css

const Card = ({ name, age, validity, status='', cardNumber }) => {
  return (
    <div className="card-container">
      <div className="header">
        
        <div className="card-number">Card No : {cardNumber}</div>
      </div>
      <div className="body">
        <div className="photo-placeholder"></div>
        <div className="details">
          <p>Name: <span className="data">{name}</span></p>
          <p>Age: <span className="data">{age}</span></p>
          <p>Validity: <span className="data">{validity}</span></p>
        <p>Status: <span className={`data ${status.toLowerCase()}`}>{status}</span></p>
        </div>
        <div className="barcode"></div>
      </div>
    </div>
  );
};

export default Card;