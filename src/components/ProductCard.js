import fratelliImg from "../assets/botlle-1.jpg";
import "./styles/ProductCard.css"; // style separately


const ProductCard = ({ image, name, price, stock }) => {
  return (
    <div className="productcards">
        <div className="image-card">
      <img src={image} alt={name} className="card-img" />
      </div>
      <h3>{name}</h3>
      <div className="price-stock">
      <p className="price">₹ {price}</p>
      <p className="stock">{stock} in Stock</p>
      </div>
      <button className="productbtn">Buy Now</button>
    </div>
  );
};

export default ProductCard;

