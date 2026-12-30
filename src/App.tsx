import "./App.css";
import "./styles/form.css";
import "./styles/table.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserLogin from "./components/UserLogin";
import HomePage from "./components/HomePage";
import AdminLogin from "./components/AdminLogin/AdminLogin";
import AdminDashboard from "./components/AdminDashboard/AdminDashboard";
import DummyData from "./components/DummyData";
import LandingPage from "./components/LandingPage/LandingPage";
import DeviceDimensions from "./components/DeviceDimensions";
import SignIn from "./components/SignIn/SignIn";
import UserDashboard from "./components/UserDashboard/UserDashboard";
import SignUp from "./components/SignUp/SignUp";
import ForgotPassword from "./components/ForgotPassword/ForgotPassword";
import { lazy, Suspense, useEffect } from "react";
import Lenis from "lenis";
import { loadExpenseChart } from "./components/UserDashboard/DashboardDetails/loadExpenseChart";

// Only these two pages use axios, so it is downloaded when one of them opens
const AddBasicAPI = lazy(() => import("./components/AddBasicAPI"));
const BasicAPI = lazy(() => import("./components/BasicAPI"));

function App() {
  useEffect(() => {
    // npm install lenis
    const lenis = new Lenis();
    let frame = requestAnimationFrame(raf);
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // Fetch the chart code in the background, so it is ready before the dashboard opens
    loadExpenseChart().catch(() => {});
  }, []);
  return (
    <Router>
      {/* <div>
        <nav>
          <ul>
            <li>
              <Link to="/AddExpense">Add Basic API</Link>
            </li>
            <li>
              <Link to="/BasicAPI">Basic API</Link>
            </li>
          </ul>
        </nav>
      </div> */}
      <Routes>
        <Route index path="/personal-expense-tracker-demo" element={<HomePage />} />
        <Route path="/personal-expense-tracker-demo/BasicAPI" element={<Suspense fallback={null}><BasicAPI /></Suspense>} />
        <Route path="/personal-expense-tracker-demo/AddExpense" element={<Suspense fallback={null}><AddBasicAPI /></Suspense>} />
        <Route path="/personal-expense-tracker-demo/DummyData" element={<DummyData />} />
        <Route path="/personal-expense-tracker-demo/DeviceDimentions" element={<DeviceDimensions />} />
        
        <Route path="/personal-expense-tracker-demo/UserLogin" element={<UserLogin />} />
        <Route path="/personal-expense-tracker-demo/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/personal-expense-tracker-demo/LandingPage" element={<LandingPage />} />
        <Route path="/personal-expense-tracker-demo/SignIn" element={<SignIn />} />
        <Route path="/personal-expense-tracker-demo/AdminLogin" element={<AdminLogin />} />
        {/* <Route path="/personal-expense-tracker-demo/UserDashboard" element={<UserDashboard />} /> */}
        <Route path="/personal-expense-tracker-demo/UserDashboard/*" element={<UserDashboard />} />
        <Route path="/personal-expense-tracker-demo/SignUp" element={<SignUp />} />
        <Route path="/personal-expense-tracker-demo/ForgotPassword" element={<ForgotPassword />} />
      </Routes>
    </Router>
  );
}

export default App;
