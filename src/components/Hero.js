import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-tagline">
              <i className="fas fa-link"></i> Blockchain-Powered Security
            </div>
            <h1>AI Defense for ICP dApps</h1>
            <p>
              ChainGuard Sentinel is a decentralized, ML-driven security agent that leverages blockchain technology to continuously monitor ICP dApps for vulnerabilities and attacks. Predict threats before execution and autonomously deploy countermeasures on the blockchain.
            </p>
            <div className="cta-buttons">
              <a href="#pricing" className="btn btn-primary" id="viewPricingBtn">View Pricing Plans</a>
              <a href="#demo" className="btn btn-secondary" id="viewDemoBtn">View Demo</a>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/images/logo.jpg" alt="Logo" />
          </div>
        </div>
      </div>
    </section>
  );
}