import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import axios from "axios";

export default function CreateTransaction() {
  const [formData, setFormData] = useState({
    code: "",
    transaction_date: "",
    wash_type: "NORMAL",
    infectious_type: "NON_INFECTIOUS",
    total_weight: 0,
    total_weight_scales: 0,
    total_qty: 1,
    corporate_id: "",
    details: [{ item_id: "" }],
  });
  const [availableItems, setAvailableItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchAvailableItems();

    // Set default values
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    if (userData.corporates?.corporate_id) {
      setFormData((prev) => ({
        ...prev,
        corporate_id: userData.corporates.corporate_id,
        transaction_date: new Date().toISOString().slice(0, 16),
      }));
    }
  }, []);

  const fetchAvailableItems = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        "/api/items?status=REGISTERED&limit=100",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.code === 0) {
        setAvailableItems(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching items:", error);
      setError("Gagal memuat data item");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDetailChange = (index, value) => {
    const newDetails = [...formData.details];
    newDetails[index].item_id = value;
    setFormData((prev) => ({
      ...prev,
      details: newDetails,
    }));
  };

  const addDetail = () => {
    setFormData((prev) => ({
      ...prev,
      details: [...prev.details, { item_id: "" }],
      total_qty: prev.details.length + 1,
    }));
  };

  const removeDetail = (index) => {
    const newDetails = formData.details.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      details: newDetails,
      total_qty: newDetails.length,
    }));
  };

  const validateForm = () => {
    if (!formData.transaction_date) {
      return false;
    }

    // Check if all details have item_id
    return formData.details.every((detail) => detail.item_id.trim() !== "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      setError("Mohon lengkapi semua field yang wajib diisi");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "/api/in-transactions/create",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.code === 0) {
        router.push("/transactions");
      } else {
        setError(response.data.message || "Gagal membuat transaksi");
      }
    } catch (error) {
      console.error("Error creating transaction:", error);
      setError(error.response?.data?.message || "Gagal membuat transaksi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Buat Transaksi">
      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav className="text-[12px] font-medium flex items-center gap-1 text-slate-500">
          <button
            onClick={() => router.push("/transactions")}
            className="hover:text-slate-700 cursor-pointer"
          >
            Transaksi
          </button>
          <svg
            className="w-3 h-3 text-slate-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m9 6 6 6-6 6"
            />
          </svg>
          <span className="text-slate-700">Buat Transaksi</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-[24px] md:text-[26px] font-semibold text-slate-800">
            Buat Transaksi Masuk
          </h1>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => router.push("/transactions")}
              className="h-[42px] px-6 rounded-md text-[13px] font-medium bg-[#E0E6F2] hover:bg-[#d6deec] text-slate-700 transition"
            >
              Kembali
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || !validateForm()}
              className="h-[42px] px-7 rounded-md text-[13px] font-semibold bg-primary-500 hover:bg-primary-600 disabled:bg-slate-300 disabled:text-slate-500 text-white transition"
            >
              {loading ? "Loading..." : "Buat Transaksi"}
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <section className="bg-white shadow-card rounded-xl p-6 md:p-8">
            <h2 className="section-title">Informasi Transaksi</h2>

            <div className="space-y-7">
              {/* Transaction Date */}
              <div>
                <label htmlFor="transaction_date" className="field-label req">
                  Tanggal Transaksi
                </label>
                <input
                  id="transaction_date"
                  name="transaction_date"
                  type="datetime-local"
                  value={formData.transaction_date}
                  onChange={handleInputChange}
                  required
                  className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                />
              </div>

              {/* Transaction Code */}
              <div>
                <label htmlFor="code" className="field-label">
                  Kode Transaksi
                </label>
                <input
                  id="code"
                  name="code"
                  type="text"
                  value={formData.code}
                  onChange={handleInputChange}
                  placeholder="Kosongkan untuk auto generate"
                  className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                />
                <p className="help-text">
                  Jika dikosongkan, sistem akan generate otomatis
                </p>
              </div>

              {/* Wash Type & Infectious Type */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="wash_type" className="field-label req">
                    Tipe Cuci
                  </label>
                  <select
                    id="wash_type"
                    name="wash_type"
                    value={formData.wash_type}
                    onChange={handleInputChange}
                    className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                  >
                    <option value="NORMAL">NORMAL</option>
                    <option value="INTENSIVE">INTENSIVE</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="infectious_type" className="field-label req">
                    Tipe Infeksi
                  </label>
                  <select
                    id="infectious_type"
                    name="infectious_type"
                    value={formData.infectious_type}
                    onChange={handleInputChange}
                    className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                  >
                    <option value="NON_INFECTIOUS">NON INFECTIOUS</option>
                    <option value="INFECTIOUS">INFECTIOUS</option>
                  </select>
                </div>
              </div>

              {/* Weight Information */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="total_weight" className="field-label">
                    Total Weight (kg)
                  </label>
                  <input
                    id="total_weight"
                    name="total_weight"
                    type="number"
                    min="0"
                    step="0.1"
                    value={formData.total_weight}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="total_weight_scales" className="field-label">
                    Weight Scales (kg)
                  </label>
                  <input
                    id="total_weight_scales"
                    name="total_weight_scales"
                    type="number"
                    min="0"
                    step="0.1"
                    value={formData.total_weight_scales}
                    onChange={handleInputChange}
                    placeholder="0"
                    className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="divider"></div>

              {/* Item Details */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="section-title mb-0">Detail Item</h3>
                  <button
                    type="button"
                    onClick={addDetail}
                    className="inline-flex items-center gap-1.5 rounded-md bg-primary-500 hover:bg-primary-600 text-white text-[13px] font-medium px-3.5 py-2 transition"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4.5v15m7.5-7.5h-15"
                      />
                    </svg>
                    Tambah Item
                  </button>
                </div>

                <div className="space-y-3">
                  {formData.details.map((detail, index) => (
                    <div key={index} className="flex gap-3 items-end">
                      <div className="flex-1">
                        <label
                          htmlFor={`item_id_${index}`}
                          className="field-label req"
                        >
                          Item #{index + 1}
                        </label>
                        <select
                          id={`item_id_${index}`}
                          value={detail.item_id}
                          onChange={(e) =>
                            handleDetailChange(index, e.target.value)
                          }
                          required
                          className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                        >
                          <option value="">Pilih Item</option>
                          {availableItems.map((item) => (
                            <option key={item.item_id} value={item.item_id}>
                              {item.item_id} - {item.item_types?.name} (
                              {item.rooms?.name})
                            </option>
                          ))}
                        </select>
                      </div>
                      {formData.details.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeDetail(index)}
                          className="h-11 w-11 flex items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 transition"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <p className="text-sm text-slate-600">
                    <strong>Total Item:</strong> {formData.details.length}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </form>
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
        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 18px;
        }
        .divider {
          height: 1px;
          background: #edf0f5;
          margin: 26px 0;
        }
        .help-text {
          font-size: 11px;
          color: #64748b;
          margin-top: 6px;
        }
      `}</style>
    </Layout>
  );
}
