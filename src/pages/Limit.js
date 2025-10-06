import Header from "../components/Header";
import "./Limit.css";
import ProductCard from "../components/ProductCard";
import fratelliImg from "../assets/botlle-1.jpg";

const products = [
  { id: 1, name: "Sula Chenin Blanc", price: 300, stock: 20, image:  fratelliImg },
  { id: 2, name: "Fratelli SETTE", price: 380, stock: 20, image:  fratelliImg },
  { id: 3, name: "Myra Misfit", price: 700, stock: 20, image:  fratelliImg  },
  { id: 4, name: "Sula Cabernet Shiraz", price: 1000, stock: 20, image:  fratelliImg  },
];


function checklimit() {
  return (
    <>
      <Header />
      <div className="app-container">
        <div className="main">
          <div className="left-section">
            <div className="search-box">
              <input type="text" placeholder="Search Wines" className="type" />
              <button>Search</button>
            </div>
            <div className="products">
              {products.map((p) => (
                <ProductCard
                  key={p.id}
                  image={p.image}
                  name={p.name}
                  price={p.price}
                  stock={p.stock}
                />
              ))}
            </div>
          </div>
                {/* this is right section */}
          <div className="right-section">
            <div className="customer-card">
              <h3>Customer Card</h3>
              <div className="search-box2">
                <input type="text" placeholder="Enter Customer Number" />
                <button>Search</button>
              </div>

              <div className="customer-details">
                <p>
                  <b>Card Number :</b> 1234 5678 9108
                </p>
                <p>
                  <b>Status :</b> <span className="active">Active</span>
                </p>
                <p>
                  <b>Bottle Limit :</b> 1/2
                </p>
              </div>
            </div>

            <div className="cart">
              <h3>Cart</h3>
              <div className="cart-item">
                <div className="item-image"></div>
                <div className="item-details">
                  <p className="item-name">Sula Chenin Blanc</p>
                  <p className="item-price">₹ 300</p>
                  <div className="qty-controls">
                    <button className="qty-btn">+</button>
                    <span className="qty-value">1</span>
                    <button className="qty-btn">-</button>
                  </div>
                </div>
                <button className="delete-btn">🗑</button>
              </div>
              <div className="cart-item">
                <div className="item-image"></div>
                <div className="item-details">
                  <p className="item-name">Fratelli SETTE</p>
                  <p className="item-price">₹ 600</p>
                  <div className="qty-controls">
                    <button className="qty-btn">+</button>
                    <span className="qty-value">1</span>
                    <button className="qty-btn">-</button>
                  </div>
                </div>
                <button className="delete-btn">🗑</button>
              </div>
              <div className="cart-item">
                <div className="item-image"></div>
                <div className="item-details">
                  <p className="item-name">Myra Misfit</p>
                  <p className="item-price">₹ 380</p>
                  <div className="qty-controls">
                    <button className="qty-btn">+</button>
                    <span className="qty-value">1</span>
                    <button className="qty-btn">-</button>
                  </div>
                </div>
                <button className="delete-btn">🗑</button>
              </div>
            </div>

            <div className="bill-summary">
              <p>
                <b>Sub Total :</b> ₹ 300
              </p>
              <p>
                <b>Tax :</b> ₹ 300
              </p>
              <p>
                <b>Total :</b> ₹ 600
              </p>
              <button className="generate-btn">Generate Bill</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default checklimit;
