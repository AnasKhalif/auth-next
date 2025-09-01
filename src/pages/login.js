import { useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("/api/login", formData);

      if (response.data.code === 0) {
        // Store token in localStorage
        localStorage.setItem("token", response.data.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.data));

        // Redirect to dashboard
        router.push("/dashboard");
      } else {
        setError(response.data.message || "Login failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-body flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-card p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-slate-800 mb-2">Login</h1>
          <p className="text-slate-600">Masuk ke dashboard</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="field-label req">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Masukkan email"
              className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="password" className="field-label req">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Masukkan password"
              className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-11 rounded-lg bg-primary-500 hover:bg-primary-600 disabled:bg-slate-300 disabled:text-slate-500 text-white text-sm font-medium transition-colors"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          <p>Test Credentials:</p>
          <p>Email: sons@gmail.com</p>
          <p>Password: 1234512345</p>
        </div>
      </div>

      <style jsx>{`
        .field-label {
          font-size: 13px;
          font-weight: 500;
          color: #1e293b;
        }
        .req:after {
          content: " *";
          color: #dc2626;
          font-weight: 600;
        }
        :global(.bg-body) {
          background-color: #f5f7fc;
        }
        :global(.shadow-card) {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1),
            0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        :global(.bg-primary-500) {
          background-color: #2563eb !important;
        }
        :global(.hover\\:bg-primary-600:hover) {
          background-color: #1d4ed8 !important;
        }
        :global(.border-primary-500) {
          border-color: #2563eb;
        }
        :global(.focus\\:border-primary-500:focus) {
          border-color: #2563eb;
        }
        :global(.focus\\:ring-primary-500\\/15:focus) {
          --tw-ring-color: rgba(37, 99, 235, 0.15);
        }
      `}</style>
    </div>
  );
}
