import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";
import MultiStepForm from "./pages/MultiStepForm";
import Home from "./pages/Home";
import Limit from "./pages/Limit";
import Card from "./pages/Card";


const App = () => {
  const userData = {
    name: 'Jaya Suriya',
    age: 25,
    validity: '20-10-2025 to 20-01-2026',
    status: 'Active',
    cardNumber: '1234 5678 9108',
  };

  

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/home" element={<Home/>}/>
        <Route path="/Form" element={<MultiStepForm/>}/>
        <Route path="/Limit" element={<Limit/>}/>
        <Route path="/Card" element={<Card/>}/>
      </Routes>
    </Router>
  <div style={{ padding: '50px' }}>
      <h1>My Smart Card</h1>
      <Card
        name={userData.name}
        age={userData.age}
        validity={userData.validity}
        status={userData.status}
        cardNumber={userData.cardNumber}
      />
    </div>
    </>

  );
}

export default App;