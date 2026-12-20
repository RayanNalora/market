import { useState } from "react";
import { Link } from "react-router-dom";

const inputs = [
  {
    id: 1,
    name: "name",
    label: "Name",
    type: "text",
    placeholder: "Enter your name",
    autoComplete: "name",
  },
  {
    id: 2,
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Enter your email",
    autoComplete: "email",
  },
  {
    id: 3,
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Create a password",
    autoComplete: "new-password",
  },
];

function CreateAccount() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // تحديث بيانات الحقول
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  // إرسال النموذج
  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      // لاحقاً سنضع طلب API الخاص بقاعدة البيانات هنا

      console.log("Account Data:", formData);

    } 
    // catch (err) {
    //   setError("Something went wrong. Please try again.");
    // } 
    finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#fafafa]">

      {/* Header */}
      <header className="absolute top-0 left-0 z-10 flex w-full items-center justify-between px-6 py-6 sm:px-10 lg:px-12">

        <Link to="/" className="flex flex-col">
          <span className="text-2xl font-black tracking-tighter">
            NOVA
          </span>

          <span className="text-[10px] font-semibold tracking-[5px]">
            TECH
          </span>
        </Link>

        <button
          type="button"
          className="text-xs font-medium text-gray-600 hover:text-black"
        >
          English
        </button>

      </header>

      {/* Main Content */}
      <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">

        {/* Form Section */}
        <section className="flex items-center justify-center px-6 pb-12 pt-28 sm:px-12 lg:px-20">

          <div className="w-full max-w-[420px]">

            {/* Title */}
            <div className="mb-10 text-center">

              <h1 className="mb-3 text-3xl font-semibold tracking-tight text-[#17283d]">
                Create an account
              </h1>

              <p className="text-sm text-gray-400">
                Join NOVA TECH and discover our latest products.
              </p>

            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-7">

              {inputs.map((input) => (
                <div key={input.id}>

                  <label
                    htmlFor={input.name}
                    className="mb-2 block text-xs font-medium text-gray-500"
                  >
                    {input.label}
                  </label>

                  <input
                    id={input.name}
                    name={input.name}
                    type={input.type}
                    placeholder={input.placeholder}
                    autoComplete={input.autoComplete}
                    value={formData[input.name]}
                    onChange={handleChange}
                    required
                    className="w-full border-b border-gray-300 bg-transparent py-3 text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-300 focus:border-[#17283d]"
                  />

                </div>
              ))}

              {/* Error Message */}
              {error && (
                <p className="text-sm text-red-500">
                  {error}
                </p>
              )}
{/* Create Account Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#10243d] py-3.5 text-sm font-medium text-white transition-all hover:bg-[#1b3554] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              {/* Google Button */}
              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 border border-gray-300 bg-white py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <span className="text-lg font-bold">G</span>
                Sign up with Google
              </button>

            </form>

            {/* Login Link */}
            <div className="mt-12 text-center text-xs text-gray-500">

              Already have an account?

              <Link
                to="/login"
                className="ml-2 font-semibold text-[#17283d] underline underline-offset-4 hover:text-gray-500"
              >
                Sign in
              </Link>

            </div>

          </div>

        </section>

        {/* Image Section */}
        <section className="hidden p-4 lg:block">

          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
            alt="Minimalist interior"
            className="h-full min-h-[700px] w-full rounded-xl object-cover"
          />

        </section>

      </main>

    </div>
  );
}

export default CreateAccount;
