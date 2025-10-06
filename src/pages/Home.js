import Header from "../components/Header.js";
import icon1 from "../assets/card-removebg-preview.png";
import icon2 from "../assets/check-removebg-preview.png";
import icon3 from "../assets/profile-removebg-preview.png";
import "./Home.css";
import { useNavigate } from "react-router-dom";



function Home() {
       const navigate = useNavigate();
    return (
        <div className="homes">
            <Header/>
            <div className="cards">
                 
                <div  onClick={()=>{navigate("/Form");}} className="card">
                    <img src={icon3} alt="LiquorLimit Logo" className="icon" />
                    <h3>Create Card</h3>
                    <p>Create your card and get started instantly</p>
                </div>
                <div onClick={()=>{navigate("/Limit");}} className="card">
                    <img src={icon1} alt="LiquorLimit Logo" className="icon" />
                    <h3>Check Limit</h3>
                    <p>Quick card Check -- see your buying limit</p>
                </div>
                
                <div className="card">
                    <img src={icon2} alt="LiquorLimit Logo" className="icon" />
                    <h3>Renew Card</h3>
                    <p>Renew your card to continue to enjoying your services</p>
                </div>
            </div>
        </div>
        );
}

export default Home;