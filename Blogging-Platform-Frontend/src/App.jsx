import { useSelector } from "react-redux";
import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

const App = () => {
  // Use useSelector to access the user state from the Redux store
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="bg-gray-100 min-h-screen font-sans antialiased text-gray-800">
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App;