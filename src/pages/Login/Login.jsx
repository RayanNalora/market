import loginBg from "../../assets/bg.png";

const inputs = [
  {
    id: 1,
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
  },
  {
    id: 2,
    label: "Password",
    type: "password",
    placeholder: "Enter password",
  },
];

function Login() {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4 py-10"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="w-full max-w-[420px] bg-white rounded-md shadow-xl px-8 py-10 sm:px-10">

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="text-center">
            <h1 className="text-3xl font-black tracking-tighter leading-none">
              NOVA
            </h1>
            <span className="text-xs tracking-[5px] font-semibold">
              TECH
            </span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-serif text-gray-900">
            Login to
          </h2>
          <h2 className="text-2xl font-serif text-gray-900">
            your Account
          </h2>
        </div>

        {/* Form */}
        <form className="space-y-6">

          {inputs.map((input) => (
            <div key={input.id}>
              <label className="block text-xs font-semibold text-[#9b9b75] mb-1">
                {input.label}
              </label>

              <input
                type={input.type}
                placeholder={input.placeholder}
                className="w-full border-b border-[#c5c5a8] pb-2 text-sm outline-none focus:border-black transition-colors placeholder:text-gray-400"
              />
            </div>
          ))}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-black text-white text-sm font-semibold py-3 mt-3 hover:bg-gray-800 transition-colors"
          >
            SIGN IN
          </button>
        </form>

        {/* Forgot Password */}
        <div className="text-center mt-6 text-xs text-gray-600">
          Forgot password?

          <button
            type="button"
            className="text-[#9b9b75] underline ml-1 hover:text-black"
          >
            Retrieve it
          </button>
        </div>

      </div>
    </div>
  );
}

export default Login;
