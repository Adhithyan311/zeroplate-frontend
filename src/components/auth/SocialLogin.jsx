import { FaGoogle } from "react-icons/fa";

function SocialLogin() {
  return (
    <div className="mt-6">

      <div className="flex items-center gap-4 my-6">
        <div className="flex-1 border-t"></div>
        <span className="text-gray-400 text-sm">OR</span>
        <div className="flex-1 border-t"></div>
      </div>

      <button
        className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-3 hover:bg-gray-50 transition"
      >
        <FaGoogle className="text-red-500" />

        Continue with Google
      </button>

    </div>
  );
}

export default SocialLogin;