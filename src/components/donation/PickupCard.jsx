import {
  FaMapMarkerAlt,
  FaPhone,
  FaClock,
} from "react-icons/fa";

function PickupCard({ formData, setFormData }) {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div
      className="
        rounded-3xl
        border
        border-emerald-100
        bg-gradient-to-br
        from-emerald-50
        to-white
        p-8
        shadow-sm
      "
    >
      {/* Header */}

      <div className="mb-8">

        <span
          className="
            inline-flex
            rounded-full
            bg-emerald-100
            px-3
            py-1
            text-xs
            font-bold
            uppercase
            tracking-wider
            text-emerald-700
          "
        >
          Pickup Information
        </span>

        <h3 className="mt-3 text-2xl font-bold text-slate-900">
          📍 Pickup Details
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Provide accurate pickup information so volunteers can
          collect your donation quickly.
        </p>

      </div>

      <div className="space-y-7">

        {/* Location */}

        <div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Pickup Location
          </label>

          <div
            className="
              flex
              items-center
              gap-4
              rounded-2xl
              border
              border-slate-300
              bg-white
              px-5
              py-4
              transition-all
              duration-200
              focus-within:border-emerald-500
              focus-within:ring-4
              focus-within:ring-emerald-100
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-emerald-100
                text-emerald-600
              "
            >
              <FaMapMarkerAlt />
            </div>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter pickup location"
              className="
                w-full
                bg-transparent
                text-slate-700
                placeholder:text-slate-400
                outline-none
              "
            />

          </div>

        </div>

        {/* Phone */}

        <div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Contact Number
          </label>

          <div
            className="
              flex
              items-center
              gap-4
              rounded-2xl
              border
              border-slate-300
              bg-white
              px-5
              py-4
              transition-all
              duration-200
              focus-within:border-emerald-500
              focus-within:ring-4
              focus-within:ring-emerald-100
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-emerald-100
                text-emerald-600
              "
            >
              <FaPhone />
            </div>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter contact number"
              className="
                w-full
                bg-transparent
                text-slate-700
                placeholder:text-slate-400
                outline-none
              "
            />

          </div>

        </div>

        {/* Pickup Time */}

        <div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Preferred Pickup Time
          </label>

          <div
            className="
              flex
              items-center
              gap-4
              rounded-2xl
              border
              border-slate-300
              bg-white
              px-5
              py-4
              transition-all
              duration-200
              focus-within:border-emerald-500
              focus-within:ring-4
              focus-within:ring-emerald-100
            "
          >
            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-xl
                bg-emerald-100
                text-emerald-600
              "
            >
              <FaClock />
            </div>

            <input
              type="time"
              name="pickupTime"
              value={formData.pickupTime}
              onChange={handleChange}
              className="
                w-full
                bg-transparent
                text-slate-700
                outline-none
              "
            />

          </div>

        </div>

        {/* AI Suggestion */}

        <div
          className="
            flex
            items-start
            gap-4
            rounded-2xl
            border
            border-emerald-200
            bg-emerald-50
            p-5
          "
        >
          <div className="text-2xl">
            🤖
          </div>

          <div>

            <p className="text-sm font-bold text-emerald-700">
              Zero AI Recommendation
            </p>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Scheduling pickup within the next{" "}
              <span className="font-semibold text-emerald-700">
                2 hours
              </span>{" "}
              increases successful matching and ensures maximum food
              freshness for beneficiaries.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default PickupCard;