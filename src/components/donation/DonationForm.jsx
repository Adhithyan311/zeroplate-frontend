import { useState } from "react";
import { motion } from "framer-motion";

import FoodCategory from "./FoodCategory";
import MealCounter from "./MealCounter";
import DonateButton from "./DonateButton";
import PickupCard from "./PickupCard";
import SuccessPopup from "./SuccessPopup";

function DonationForm() {
  const [status, setStatus] = useState("idle");

  const [formData, setFormData] = useState({
    foodName: "",
    description: "",
    expiry: "",
    location: "",
    phone: "",
    pickupTime: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    setStatus("matching");

    setTimeout(() => {
      setStatus("scheduled");
    }, 2500);

    setTimeout(() => {
      setStatus("success");
    }, 4500);
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="
        relative
        overflow-hidden
        rounded-[30px]
        border
        border-slate-200
        bg-white
        p-8
        shadow-sm
        lg:p-10
      "
    >
      {/* Background Decoration */}

      <div
        className="
          absolute
          -top-20
          -right-20
          h-64
          w-64
          rounded-full
          bg-emerald-100/40
          blur-3xl
          pointer-events-none
        "
      />

      <div className="relative z-10">

        {/* Header */}

        <div className="mb-10">

          <span
            className="
              inline-flex
              items-center
              rounded-full
              bg-emerald-100
              px-4
              py-1.5
              text-xs
              font-bold
              uppercase
              tracking-wider
              text-emerald-700
            "
          >
            🍃 Food Rescue
          </span>

          <h2
            className="
              mt-4
              text-4xl
              font-black
              tracking-tight
              text-slate-900
            "
          >
            Create Donation
          </h2>

          <p
            className="
              mt-3
              max-w-2xl
              text-base
              leading-7
              text-slate-500
            "
          >
            Share your surplus food with nearby NGOs and help reduce
            food waste while feeding people in need.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-10"
        >
          {/* Food Information */}

          <section
            className="
              rounded-3xl
              border
              border-slate-200
              bg-slate-50/70
              p-6
            "
          >
            <h3 className="mb-6 text-xl font-bold text-slate-900">
              1. Food Information
            </h3>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Food Name
            </label>

            <input
              type="text"
              name="foodName"
              value={formData.foodName}
              onChange={handleChange}
              placeholder="Example: Veg Biryani"
              required
              className="
                w-full
                rounded-2xl
                border
                border-slate-300
                bg-white
                px-5
                py-4
                text-slate-800
                outline-none
                transition-all
                duration-200
                placeholder:text-slate-400
                focus:border-emerald-500
                focus:ring-4
                focus:ring-emerald-100
              "
            />

            <div className="mt-8">
              <FoodCategory />
            </div>

            <div className="mt-8">
              <MealCounter />
            </div>

          </section>

          {/* Food Details */}

          <section
            className="
              rounded-3xl
              border
              border-slate-200
              bg-slate-50/70
              p-6
            "
          >
            <h3 className="mb-6 text-xl font-bold text-slate-900">
              2. Food Details
            </h3>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Description
            </label>

            <textarea
              rows="5"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your food, ingredients, quantity, packaging and any important information..."
              className="
                w-full
                rounded-2xl
                border
                border-slate-300
                bg-white
                px-5
                py-4
                outline-none
                transition-all
                duration-200
                placeholder:text-slate-400
                focus:border-emerald-500
                focus:ring-4
                focus:ring-emerald-100
              "
            />

            <div className="mt-8">

              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Best Before
              </label>

              <input
                type="datetime-local"
                name="expiry"
                value={formData.expiry}
                onChange={handleChange}
                className="
                  w-full
                  rounded-2xl
                  border
                  border-slate-300
                  bg-white
                  px-5
                  py-4
                  outline-none
                  transition-all
                  duration-200
                  focus:border-emerald-500
                  focus:ring-4
                  focus:ring-emerald-100
                "
              />

            </div>

          </section>

          {/* Pickup */}

          <section
            className="
              rounded-3xl
              border
              border-slate-200
              bg-slate-50/70
              p-6
            "
          >
            <h3 className="mb-6 text-xl font-bold text-slate-900">
              3. Pickup Details
            </h3>

            <PickupCard
              formData={formData}
              setFormData={setFormData}
            />
          </section>

          {/* Submit */}

          <DonateButton status={status} />

          {status === "success" && <SuccessPopup />}
        </form>

      </div>
    </motion.div>
  );
}

export default DonationForm;