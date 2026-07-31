import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FaCloudUploadAlt,
  FaTrash,
  FaCheckCircle,
} from "react-icons/fa";

function UploadCard() {
  const inputRef = useRef(null);

  const [image, setImage] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const uploadImage = (file) => {
    if (file && file.type.startsWith("image/")) {
      setImage(URL.createObjectURL(file));

      setAnalyzing(true);
      setAnalyzed(false);

      setTimeout(() => {
        setAnalyzing(false);
        setAnalyzed(true);
      }, 2500);
    }
  };

  const handleImage = (e) => {
    uploadImage(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();

    setDragging(false);

    uploadImage(e.dataTransfer.files[0]);
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="
        rounded-[30px]
        border
        border-slate-200
        bg-white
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
          AI Vision
        </span>

        <h2 className="mt-3 text-3xl font-black text-slate-900">
          📸 Upload Food Image
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Upload a clear photo of the food. Zero AI will analyze
          freshness, quality, and estimate the number of meals.
        </p>

      </div>

      {!image ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current.click()}
          className={`
            group
            flex
            h-80
            cursor-pointer
            flex-col
            items-center
            justify-center
            rounded-3xl
            border-2
            border-dashed
            transition-all
            duration-300

            ${
              dragging
                ? "border-emerald-500 bg-emerald-50"
                : "border-slate-300 hover:border-emerald-400 hover:bg-emerald-50/50"
            }
          `}
        >
          <div
            className="
              mb-6
              flex
              h-20
              w-20
              items-center
              justify-center
              rounded-3xl
              bg-emerald-100
              text-emerald-600
              transition-transform
              duration-300
              group-hover:scale-110
            "
          >
            <FaCloudUploadAlt className="text-4xl" />
          </div>

          <h3 className="text-2xl font-bold text-slate-900">
            Drag & Drop your image
          </h3>

          <p className="mt-3 text-slate-500">
            or <span className="font-semibold text-emerald-600">browse files</span>
          </p>

          <p className="mt-6 rounded-full bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-500">
            JPG • PNG • JPEG
          </p>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImage}
          />
        </div>
      ) : (
        <div>

          {/* Preview */}

          <div className="relative overflow-hidden rounded-3xl">

            <motion.img
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              src={image}
              alt="Food"
              className="
                h-80
                w-full
                rounded-3xl
                object-cover
              "
            />

            <button
              onClick={() => {
                setImage(null);
                setAnalyzed(false);
              }}
              className="
                absolute
                right-5
                top-5
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-red-500
                text-white
                shadow-lg
                transition
                hover:bg-red-600
              "
            >
              <FaTrash />
            </button>

          </div>

          {/* AI Progress */}

          {analyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="
                mt-6
                rounded-3xl
                border
                border-emerald-200
                bg-emerald-50
                p-6
              "
            >
              <div className="flex items-center justify-between">

                <div>

                  <h4 className="font-bold text-emerald-700">
                    🤖 Zero AI is analyzing your image
                  </h4>

                  <p className="mt-1 text-sm text-slate-600">
                    Detecting food quality, freshness and meal estimate...
                  </p>

                </div>

                <span className="text-sm font-bold text-emerald-700">
                  Processing
                </span>

              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-emerald-200">

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.5 }}
                  className="
                    h-full
                    rounded-full
                    bg-gradient-to-r
                    from-emerald-500
                    to-teal-600
                  "
                />

              </div>

            </motion.div>
          )}

          {/* Success */}

          {analyzed && (
            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="
                mt-6
                flex
                items-center
                gap-4
                rounded-3xl
                border
                border-emerald-200
                bg-emerald-50
                p-6
              "
            >
              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-emerald-500
                  text-white
                "
              >
                <FaCheckCircle />
              </div>

              <div>

                <h4 className="font-bold text-emerald-700">
                  Analysis Complete
                </h4>

                <p className="mt-1 text-sm text-slate-600">
                  Zero AI successfully analyzed your food image and is
                  ready to recommend the best rescue strategy.
                </p>

              </div>

            </motion.div>
          )}

        </div>
      )}
    </motion.div>
  );
}

export default UploadCard;