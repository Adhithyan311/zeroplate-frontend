import "./Hero.css";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  UtensilsCrossed,
  ShieldCheck,
  HeartHandshake,
  Building2,
} from "lucide-react";

import Button from "../common/Button";
import HeroIllustration from "../../assets/hero-illustration.png";

function Hero() {
  return (
    <section id="home" className="hero">

      {/* Background Blobs */}

      <div className="hero-blob hero-blob-left"></div>
      <div className="hero-blob hero-blob-right"></div>

      <div className="hero-container">

      

        {/* ================= HERO ================= */}

        <div className="hero-main">

          {/* LEFT */}

          <motion.div
            className="hero-left"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="hero-badge">

              <span className="badge-dot"></span>

              <span>
                ZeroPlate AI
              </span>

            </div>

            <h1 className="hero-title">

              <span className="hero-dark">
  Rescue Food.
</span>

<span className="hero-green">
  Reduce Waste.
</span>

<span className="hero-green">
  Spread Hope.
</span>

            </h1>

            <p className="hero-description">

              ZeroPlate AI connects restaurants,
              NGOs and volunteers to rescue
              surplus food before it becomes waste
              and deliver it to people who truly
              need it.

            </p>

            <div className="hero-buttons">

    <Link to="/choose-login">
        <button className="hero-btn-primary">
            Donate Food 
        </button>
    </Link>

    <Link to="/choose-login">
        <button className="hero-btn-secondary">
            Partner With Us
        </button>
    </Link>

</div>

          </motion.div>

          {/* RIGHT */}

       <motion.div
  className="hero-right"
  initial={{ opacity: 0, x: 40 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  style={{
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <img
    src={HeroIllustration}
    alt="Hero"
    style={{
      width: "580px",      // Increase only the image
      maxWidth: "100%",
      height: "auto",
      objectFit: "contain",
    }}
  />
</motion.div>
        </div>

        {/* ================= STATS ================= */}

        <div className="hero-stats">

          <div className="stat-card">

            <div className="stat-icon green">

              <UtensilsCrossed size={20} />

            </div>

            <div>

              <h3>12,458+</h3>

              <p>Meals Shared</p>

            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon lime">

              <ShieldCheck size={20} />

            </div>

            <div>

              <h3>8,920 kg</h3>

              <p>Food Saved</p>

            </div>

          </div>
                    <div className="stat-card">

            <div className="stat-icon orange">

              <HeartHandshake size={20} />

            </div>

            <div>

              <h3>4,321+</h3>

              <p>Lives Impacted</p>

            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon blue">

              <Building2 size={20} />

            </div>

            <div>

              <h3>126+</h3>

              <p>Active NGOs</p>

            </div>

          </div>

        </div>

        {/* ================= QUOTE ================= */}

        

      </div>

    </section>
  );
}

export default Hero;