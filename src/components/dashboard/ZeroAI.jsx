import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Bot,
  BrainCircuit,
} from "lucide-react";

import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../common/Card";

import Button from "../common/Button";
import mascotSvg from "../../assets/images/zero-mascot.svg";

import "./ZeroAI.css";

function ZeroAI({
  suggestion = "You can help more people in your area by donating during evenings. Peak need time: 6 PM - 9 PM",
  onActionClick,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="zero-ai-wrapper"
    >
      <Card
        variant="hero"
        padding="lg"
        className="zero-ai-card"
      >
        {/* Decorative Background */}

        <div className="zero-ai-background" />

        <CardHeader
          className="zero-ai-header"
          action={
            <div className="zero-ai-badge">
              <Sparkles className="zero-ai-badge-icon" />
              <span>AI Assistant</span>
            </div>
          }
        >
          <CardTitle className="zero-ai-title">

            <div className="zero-ai-title-icon">

              <BrainCircuit className="zero-ai-title-icon-svg" />

            </div>

            <div>

              <span className="zero-ai-title-text">
                Zero AI Assistant
              </span>

              <span className="zero-ai-subtitle">
                Personalized recommendation
              </span>

            </div>

          </CardTitle>
        </CardHeader>

        <CardContent className="zero-ai-content">

          <div className="zero-ai-layout">

            {/* Left */}

            <div className="zero-ai-left">

              <div className="zero-ai-message">

                <div className="zero-ai-message-row">

                  <Bot className="zero-ai-message-icon" />

                  <p className="zero-ai-message-text">
                    {suggestion}
                  </p>

                </div>

              </div>

              <div className="zero-ai-button-wrapper">

                <Link to="/map">

                  <Button
                    variant="primary"
                    size="md"
                    icon={ArrowRight}
                    iconPosition="right"
                    onClick={onActionClick}
                    className="zero-ai-button"
                  >
                    View Opportunities
                  </Button>

                </Link>

              </div>

            </div>

            {/* Right */}

            <motion.div
              animate={{
                y: [-6, 6, -6],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="zero-ai-mascot-container"
            >

              <img
                src={mascotSvg}
                alt="Zero AI Mascot"
                className="zero-ai-mascot"
              />

            </motion.div>

          </div>

        </CardContent>

      </Card>

    </motion.div>
  );
}

export default ZeroAI;