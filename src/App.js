import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Pricing from "./components/Pricing";
import ScanPage from "./components/ScanPage";
import Chatbot from "./components/Chatbot";
import Footer from "./components/Footer";
import Notifications from "./components/Notifications";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";
import "./style.css";

function Home() {
  return (
    <main>
      <section id="blockchain">
        <Hero />
      </section>
      <section id="process">
        {/* Add your process component or content here */}
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="demo">
        {/* Add your demo component or content here */}
      </section>
    </main>
  );
}

function App() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  return (
    <Router>
      <Header 
        onSignInClick={() => setShowSignIn(true)} 
        onSignUpClick={() => setShowSignUp(true)} 
      />
      {showSignIn && <SignIn onSuccess={() => setShowSignIn(false)} />}
      {showSignUp && <SignUp onSuccess={() => setShowSignUp(false)} />}
      <Notifications /> {/* <-- Show notifications */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/scan" element={<ScanPage />} />
        {/* Add more routes as needed */}
      </Routes>
      <Chatbot />
      <Footer />
    </Router>
  );
}

export default App;
