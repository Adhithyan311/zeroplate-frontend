import "./CallToAction.css";

import Button from "../common/Button";

function CallToAction() {
  return (
    <section className="cta">

      <div className="cta-container">

        <h2 className="cta-title">
          Every Plate Matters ❤️
        </h2>

        <p className="cta-description">
          Join ZeroPlate AI and become part of a hunger-free future.
        </p>

        <div className="cta-button">

          <Button className="cta-btn">
            Start Donating
          </Button>

        </div>

      </div>

    </section>
  );
}

export default CallToAction;