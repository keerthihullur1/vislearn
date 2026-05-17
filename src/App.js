import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import SorterPage from "./pages/SorterPage";
import BSTPage from "./pages/BSTPage";
import OSPage from "./pages/OSPage";
import AuthPage from "./pages/AuthPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/sort/bubble" element={<SorterPage />} />
          <Route path="/tree/bst" element={<BSTPage />} />
          <Route path="/os/scheduler" element={<OSPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
