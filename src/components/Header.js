import logo from "../assets/Liquir-removebg-preview.png";
import "./Header.css";
import  "./Login";
import { useNavigate } from "react-router-dom";


function Header(){
    const navigate = useNavigate();
  
    return (
    <header className="">
        <div className="nav">
            <div>
        <img src={logo} alt="LiquorLimit Logo" className="logo-1" />
        </div>
        <div className="logout-div">
            
        <button onClick={()=>{navigate("/");}} className="logout" type="submit" >LogOut</button>
        </div>
        
        </div>
    </header>
);
};
export default Header;