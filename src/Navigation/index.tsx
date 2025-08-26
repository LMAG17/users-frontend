import { Route, BrowserRouter as Router, Routes } from "react-router";
import Layout from "../Components/Layout";
import Home from "../Pages/Home";
import Login from "../Pages/Login";
import { useAppSelector } from "../redux";
import CreateUser from "../Pages/CreateUser";
import Unauthorized from "../Pages/Unauthorized";
import CompanyCreate from "../Pages/CreateCompany";
import UserDetail from "../Pages/UserDetail";

export default function Navigation() {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  if (!isAuthenticated) return <Login />;
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/create-user" element={<CreateUser />} />
          <Route path="/create-company" element={<CompanyCreate />} />
          <Route path="/user-detail/:id" element={<UserDetail />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
        </Route>
      </Routes>
    </Router>
  );
}
