import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  FileText,
  HeartHandshake,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Utensils,
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardContainer from "../../components/dashboard/DashboardContainer";
import Card, {
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/common/Card";
import Input, {
  Select,
} from "../../components/common/Input";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";

import "./DonateFood.css";

const FOOD_CATEGORIES = [
  {
    id: "veg-meals",
    label: "Veg Meals",
    icon: "🥗",
  },
  {
    id: "non-veg",
    label: "Non-Veg Meals",
    icon: "🍗",
  },
  {
    id: "fruits-veg",
    label: "Fruits & Veggies",
    icon: "🍎",
  },
  {
    id: "bakery",
    label: "Bakery & Bread",
    icon: "🥐",
  },
  {
    id: "packed",
    label: "Packaged Food",
    icon: "📦",
  },
];

function DonateFood({ onSubmit }) {

  const navigate = useNavigate();

  const [submitted, setSubmitted] = useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState("veg-meals");

  const [imagePreview, setImagePreview] =
    useState(null);

  const [formData, setFormData] = useState({
    title: "",
    quantity: "15",
    unit: "meals",
    expiryDate: "",
    address:
      "Technopark Phase 3, Main Gate, Trivandrum",
    phone: "+91 98765 43210",
    notes:
      "Freshly prepared and packed in sealed containers.",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageUpload = (e) => {

    const file =
      e.target.files &&
      e.target.files[0];

    if (file) {
      setImagePreview(
        URL.createObjectURL(file)
      );
    }
  };

  const handleSubmitForm = (e) => {

    e.preventDefault();

    if (onSubmit) {

      onSubmit({
        ...formData,
        category: selectedCategory,
      });

    }

    setSubmitted(true);

  };

  return (

    <DashboardLayout
      role="donor"
      roleTag="Donor"
    >

      <DashboardContainer
        maxWidth="max-w-6xl"
      >

        <div className="donate-food-page">

          {/* ================= HERO ================= */}

          <div className="donate-hero fade-up">

            <div className="hero-content">

              <div className="hero-left">

                <Badge
                  variant="success"
                  className="hero-badge"
                >
                  <Sparkles size={15} />
                  Zero Food Waste Initiative
                </Badge>

                <h1 className="hero-title">
                  Donate Surplus Food
                </h1>

                <p className="hero-description">
                  Help nearby NGOs rescue perfectly
                  edible food before it becomes waste.
                  Every meal you donate creates
                  real-world impact powered by
                  ZeroPlate AI.
                </p>

              </div>

              <div className="hero-stats">

                <div className="hero-stat">

                  <HeartHandshake />

                  <h3>20+</h3>

                  <p>
                    Meals Saved
                  </p>

                </div>

                <div className="hero-stat">

                  <Leaf />

                  <h3>18kg</h3>

                  <p>
                    Waste Reduced
                  </p>

                </div>

                <div className="hero-stat">

                  <Award />

                  <h3>Gold</h3>

                  <p>
                    Donor Rank
                  </p>

                </div>

              </div>

            </div>

          </div>

          <AnimatePresence>

            {submitted ? (

              <motion.div
                initial={{
                  opacity: 0,
                  scale: .95,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                }}
                className="success-card scale-in"
              >

                <div className="success-icon">
                  🎉
                </div>

                <h2>
                  Donation Submitted!
                </h2>

                <p>
                  Your food donation has been
                  successfully published.
                  Nearby NGOs and volunteers
                  have already been notified.
                  Thank you for reducing food
                  waste and feeding people
                  in need.
                </p>

                <div className="success-actions">

                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() =>
                      setSubmitted(false)
                    }
                  >
                    Donate Again
                  </Button>

                  <Button
                    variant="primary"
                    size="lg"
                    icon={ArrowRight}
                    iconPosition="right"
                    onClick={() =>
                      navigate("/donations")
                    }
                  >
                    View My Donations
                  </Button>

                </div>

              </motion.div>

            ) : (

              <form
                className="donation-form"
                onSubmit={handleSubmitForm}
              >
                                {/* ===========================================
                    FOOD CATEGORY
                =========================================== */}

                <Card className="form-card fade-up">

                  <CardHeader className="form-header">

                    <div className="form-title">

                      <div className="form-title-icon">
                        <Utensils size={26} />
                      </div>

                      <div>

                        <h3>
                          Food Category
                        </h3>

                        <p>
                          Select the category that best
                          describes your donation.
                        </p>

                      </div>

                    </div>

                    <Badge
                      variant="success"
                      className="step-badge"
                    >
                      Step 1 / 3
                    </Badge>

                  </CardHeader>

                  <CardContent>

                    <div className="category-grid">

                      {FOOD_CATEGORIES.map((category) => {

                        const active =
                          selectedCategory === category.id;

                        return (

                          <button
                            key={category.id}
                            type="button"
                            onClick={() =>
                              setSelectedCategory(category.id)
                            }
                            className={`category-card ${
                              active ? "active" : ""
                            }`}
                          >

                            {active && (

                              <div className="category-check">

                                <CheckCircle2
                                  size={16}
                                />

                              </div>

                            )}

                            <div className="category-icon">

                              {category.icon}

                            </div>

                            <h4 className="category-name">

                              {category.label}

                            </h4>

                            <p className="category-status">

                              {active
                                ? "Selected"
                                : "Click to Select"}

                            </p>

                          </button>

                        );

                      })}

                    </div>

                  </CardContent>

                </Card>

                {/* ===========================================
                    DONATION DETAILS
                =========================================== */}

                <Card className="form-card fade-up">

                  <CardHeader className="form-header">

                    <div className="form-title">

                      <div
                        className="form-title-icon"
                        style={{
                          background: "#eff6ff",
                        }}
                      >
                        <FileText
                          size={24}
                          color="#2563eb"
                        />
                      </div>

                      <div>

                        <h3>
                          Donation Details
                        </h3>

                        <p>
                          Provide accurate information
                          for faster NGO approval.
                        </p>

                      </div>

                    </div>

                    <Badge
                      variant="success"
                      className="step-badge"
                    >
                      Step 2 / 3
                    </Badge>

                  </CardHeader>

                  <CardContent>

                    <div className="form-grid">

                      {/* Food Title */}

                      <div className="full-width">

                        <div className="input-group">

                          <label>
                            Food Title
                          </label>

                          <Input
                            className="input-box"
                            name="title"
                            placeholder="Fresh Rice, Dal & Vegetable Curry"
                            value={formData.title}
                            onChange={handleChange}
                            required
                          />

                        </div>

                      </div>

                      {/* Quantity */}

                      <div className="input-group">

                        <label>
                          Quantity
                        </label>

                        <Input
                          className="input-box"
                          type="number"
                          name="quantity"
                          value={formData.quantity}
                          onChange={handleChange}
                          required
                        />

                      </div>

                      {/* Unit */}

                      <div className="input-group">

                        <label>
                          Unit
                        </label>

                        <Select
                          className="input-box"
                          name="unit"
                          value={formData.unit}
                          onChange={handleChange}
                        >

                          <option value="meals">
                            Meals
                          </option>

                          <option value="kg">
                            Kilograms
                          </option>

                          <option value="packs">
                            Packs
                          </option>

                        </Select>

                      </div>
                                          {/* Expiry Date */}

                    <div className="full-width">

                      <div className="warning-panel">

                        <div className="panel-title">

                          <div className="panel-icon">
                            <Clock
                              size={22}
                              color="#d97706"
                            />
                          </div>

                          <div>

                            <h4>
                              Best Before
                            </h4>

                            <p>
                              Helps volunteers prioritize
                              urgent food pickups.
                            </p>

                          </div>

                        </div>

                        <Input
                          className="input-box"
                          type="datetime-local"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleChange}
                          required
                        />

                      </div>

                    </div>

                    {/* Pickup Address */}

                    <div className="full-width">

                      <div className="info-panel">

                        <div className="panel-title">

                          <div className="panel-icon">

                            <MapPin
                              size={22}
                              color="#10b981"
                            />

                          </div>

                          <div>

                            <h4>
                              Pickup Location
                            </h4>

                            <p>
                              Volunteers will collect the
                              food from this location.
                            </p>

                          </div>

                        </div>

                        <Input
                          className="input-box"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          required
                        />

                      </div>

                    </div>

                    {/* Notes */}

                    <div className="full-width">

                      <div className="success-panel">

                        <div className="panel-title">

                          <div className="panel-icon">

                            <FileText
                              size={22}
                              color="#10b981"
                            />

                          </div>

                          <div>

                            <h4>
                              Special Instructions
                            </h4>

                            <p>
                              Mention packaging, allergens,
                              temperature or anything useful
                              for volunteers.
                            </p>

                          </div>

                        </div>

                        <textarea
                          className="textarea-box"
                          rows={5}
                          name="notes"
                          value={formData.notes}
                          onChange={handleChange}
                          placeholder="Example: Keep refrigerated. Packed in sealed containers."
                        />

                      </div>

                    </div>

                  </div>

                </CardContent>

              </Card>

              {/* =====================================
                  AI FOOD VERIFICATION
              ===================================== */}

              <Card className="form-card fade-up">

                <CardHeader className="form-header">

                  <div className="form-title">

                    <div
                      className="form-title-icon"
                      style={{
                        background: "#f3e8ff",
                      }}
                    >

                      <UploadCloud
                        size={24}
                        color="#9333ea"
                      />

                    </div>

                    <div>

                      <h3>
                        AI Food Verification
                      </h3>

                      <p>
                        Upload a food image so
                        ZeroPlate AI can verify
                        and classify your donation.
                      </p>

                    </div>

                  </div>

                  <Badge
                    variant="success"
                    className="step-badge"
                  >
                    Step 3 / 3
                  </Badge>

                </CardHeader>

                <CardContent>

                  <label className="upload-area">

                    {!imagePreview ? (

                      <>

                        <div className="upload-icon">

                          <UploadCloud
                            size={46}
                            color="#10b981"
                          />

                        </div>

                        <h2 className="upload-title">
                          Upload Food Image
                        </h2>

                        <p className="upload-description">
                          Drag & Drop your image
                          here or click to browse.
                          ZeroPlate AI will analyze
                          the uploaded image and
                          recommend nearby NGOs.
                        </p>

                        <div className="file-types">

                          <span className="file-chip">
                            PNG
                          </span>

                          <span className="file-chip">
                            JPG
                          </span>

                          <span className="file-chip">
                            WEBP
                          </span>

                          <span className="file-chip success">
                            Max 5 MB
                          </span>

                        </div>

                      </>

                    ) : (

                      <>

                        <img
                          src={imagePreview}
                          alt="Food Preview"
                          className="preview-image"
                        />

                        <div className="upload-success">

                          <div className="upload-success-icon">

                            <ShieldCheck size={28} />

                          </div>

                          <div>

                            <h4>
                              Image Uploaded Successfully
                            </h4>

                            <p>
                              ZeroPlate AI is ready
                              to analyze your image.
                            </p>

                          </div>

                        </div>

                      </>

                    )}

                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={handleImageUpload}
                    />

                  </label>

                  <div className="ai-benefits">

                    <div className="ai-card">

                      <div className="ai-emoji">
                        🤖
                      </div>

                      <h4>
                        AI Quality Check
                      </h4>

                      <p>
                        Detects food type,
                        freshness and category.
                      </p>

                    </div>

                    <div className="ai-card">

                      <div className="ai-emoji">
                        ⚡
                      </div>

                      <h4>
                        Faster Approval
                      </h4>

                      <p>
                        NGOs receive verified
                        donations more quickly.
                      </p>

                    </div>

                    <div className="ai-card">

                      <div className="ai-emoji">
                        🛡️
                      </div>

                      <h4>
                        Safe Distribution
                      </h4>

                      <p>
                        Better food information
                        enables safer delivery.
                      </p>

                    </div>

                  </div>

                </CardContent>

              </Card>
                            {/* =====================================
                  SUBMIT SECTION
              ===================================== */}

              <div className="submit-section fade-up">

                <div className="submit-left">

                  <div className="submit-icon">
                    <ShieldCheck size={34} />
                  </div>

                  <div className="submit-content">

                    <h3>
                      Ready to Rescue Food?
                    </h3>

                    <p>
                      Your donation will be securely shared with verified NGOs
                      and nearby volunteers. ZeroPlate AI will prioritize the
                      request based on food freshness, expiry time, and distance,
                      helping reduce food waste while feeding people in need.
                    </p>

                    <div className="submit-tags">

                      <span className="submit-tag green">
                        ✓ Verified NGOs
                      </span>

                      <span className="submit-tag blue">
                        ✓ AI Assisted
                      </span>

                      <span className="submit-tag purple">
                        ✓ Live Tracking
                      </span>

                    </div>

                  </div>

                </div>

                <div className="submit-actions">

                  <Button
                    type="button"
                    variant="ghost"
                    size="lg"
                    className="btn-cancel"
                    onClick={() => navigate("/donor")}
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={ShieldCheck}
                    className="btn-submit"
                  >
                    Submit Donation
                  </Button>

                </div>

              </div>

            </form>

          )}

        </AnimatePresence>

      </div>

    </DashboardContainer>

  </DashboardLayout>

  );

}

export default DonateFood;