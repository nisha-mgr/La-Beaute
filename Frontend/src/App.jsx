import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import CustomerRegister from "./pages/CustomerRegister";
import VendorRegister from "./pages/VendorRegister";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
             <Route path="/register" element={<CustomerRegister />} />
             <Route path="/vendor-register" element={<VendorRegister />} />
        </Routes>
    );
}

export default App;