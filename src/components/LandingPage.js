import React, { useState } from "react";
import LP1Content from "../pages/LP1Content";
import LP2Content from "../pages/LP2Content";
import LeadForm from "./LeadForm";
import Modal from "./Modal";

const LandingPage = () => {
  const path = window.location.pathname.replace("/", "") || "lp1";
  const isLP1 = path.toLowerCase().startsWith("lp1");

  const [showModal, setShowModal] = useState(false);
  const [feesData, setFeesData] = useState(null);

  const apiEndpoint = isLP1 ? "/api/fees-lp1.json" : "/api/fees-lp2.json";

  const openFees = async () => {
    setShowModal(true);
    setFeesData({ loading: true });
    try {
      const res = await fetch(apiEndpoint);
      if (!res.ok) throw new Error("Network response not ok");
      const json = await res.json();
      setFeesData(json);
    } catch (err) {
      setFeesData({ error: "Failed to load fees. Please try again later." });
    }
  };

  return (
    <div className="page">
      <header className="header">
        <h1>{isLP1 ? "Stellar University" : "Pioneer Institute"}</h1>
        <nav>
          <a href="/lp1">LP-1</a> | <a href="/lp2">LP-2</a>
        </nav>
      </header>

      <main className="container">
        <section className="hero">
          <h2>{isLP1 ? "Discover your future at Stellar University" : "Build your career at Pioneer Institute"}</h2>
          <p>Top courses, industry placements and modern campus.</p>
          <div className="cta-row">
            <button onClick={openFees} className="btn">Check Course-wise Fees</button>
            <a className="btn" href="/brochure.pdf" target="_blank" rel="noreferrer">Download Brochure</a>
            <a className="btn" href="#apply">Apply Now</a>
          </div>
        </section>

        <section className="content">
          {isLP1 ? <LP1Content /> : <LP2Content />}
        </section>

        <aside id="apply" className="form-side">
          <h3>Apply / Request Info</h3>
          <LeadForm pipedreamEndpoint={process.env.REACT_APP_PIPEDREAM || "YOUR_PIPEDREAM_URL_HERE"} source={isLP1 ? "Stellar" : "Pioneer"} />
        </aside>
      </main>

      {showModal && <Modal onClose={() => setShowModal(false)} data={feesData} />}

      <footer className="footer">© {new Date().getFullYear()} {isLP1 ? "Stellar University" : "Pioneer Institute"}</footer>
    </div>
  );
};

export default LandingPage;
