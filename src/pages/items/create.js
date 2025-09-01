import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import axios from "axios";

export default function CreateItems() {
  const [formData, setFormData] = useState({
    corporate_id: "",
    item_type_id: "",
    room_id: "",
    reff_id: "",
    procurement_date: "",
    total_qty: 1,
    details: [{ item_id: "" }],
  });
  const [itemTypes, setItemTypes] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchDropdownData();
  }, []);

  const fetchDropdownData = async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const [itemTypesRes, roomsRes] = await Promise.all([
        axios.get("/api/item-types?limit=100", { headers }),
        axios.get("/api/rooms?limit=100", { headers }),
      ]);

      if (itemTypesRes.data.code === 0) {
        setItemTypes(itemTypesRes.data.data);
      }

      if (roomsRes.data.code === 0) {
        setRooms(roomsRes.data.data);
      }

      // Set default corporate_id from user data
      const userData = JSON.parse(localStorage.getItem("user") || "{}");
      if (userData.corporates?.corporate_id) {
        setFormData((prev) => ({
          ...prev,
          corporate_id: userData.corporates.corporate_id,
        }));
      }
    } catch (error) {
      console.error("Error fetching dropdown data:", error);
      setError("Gagal memuat data dropdown");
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
    if (
      !formData.item_type_id ||
      !formData.room_id ||
      !formData.procurement_date
    ) {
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
      const response = await axios.post("/api/items/batch-create", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.code === 0) {
        router.push("/dashboard");
      } else {
        setError(response.data.message || "Gagal membuat item");
      }
    } catch (error) {
      console.error("Error creating items:", error);
      setError(error.response?.data?.message || "Gagal membuat item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Tambah Item">
      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav className="text-[12px] font-medium flex items-center gap-1 text-slate-500">
          <button
            onClick={() => router.push("/dashboard")}
            className="hover:text-slate-700 cursor-pointer"
          >
            Dashboard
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
          <span className="text-slate-700">Tambah Item</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-[24px] md:text-[26px] font-semibold text-slate-800">
            Tambah Item (Batch)
          </h1>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="h-[42px] px-6 rounded-md text-[13px] font-medium bg-[#E0E6F2] hover:bg-[#d6deec] text-slate-700 transition"
            >
              Kembali
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading || !validateForm()}
              className="h-[42px] px-7 rounded-md text-[13px] font-semibold bg-primary-500 hover:bg-primary-600 disabled:bg-slate-300 disabled:text-slate-500 text-white transition"
            >
              {loading ? "Loading..." : "Tambah Item"}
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
            <h2 className="section-title">Informasi Item</h2>

            <div className="space-y-7">
              {/* Item Type */}
              <div>
                <label htmlFor="item_type_id" className="field-label req">
                  Tipe Item
                </label>
                <select
                  id="item_type_id"
                  name="item_type_id"
                  value={formData.item_type_id}
                  onChange={handleInputChange}
                  required
                  className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                >
                  <option value="">Pilih Tipe Item</option>
                  {itemTypes.map((type) => (
                    <option key={type.item_type_id} value={type.item_type_id}>
                      {type.name} ({type.medical_type})
                    </option>
                  ))}
                </select>
              </div>

              {/* Room */}
              <div>
                <label htmlFor="room_id" className="field-label req">
                  Ruangan
                </label>
                <select
                  id="room_id"
                  name="room_id"
                  value={formData.room_id}
                  onChange={handleInputChange}
                  required
                  className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                >
                  <option value="">Pilih Ruangan</option>
                  {rooms.map((room) => (
                    <option key={room.room_id} value={room.room_id}>
                      {room.name} ({room.code})
                    </option>
                  ))}
                </select>
              </div>

              {/* Procurement Date */}
              <div>
                <label htmlFor="procurement_date" className="field-label req">
                  Tanggal Pengadaan
                </label>
                <input
                  id="procurement_date"
                  name="procurement_date"
                  type="datetime-local"
                  value={formData.procurement_date}
                  onChange={handleInputChange}
                  required
                  className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                />
              </div>

              {/* Reference ID */}
              <div>
                <label htmlFor="reff_id" className="field-label">
                  Reference ID
                </label>
                <input
                  id="reff_id"
                  name="reff_id"
                  type="text"
                  value={formData.reff_id}
                  onChange={handleInputChange}
                  placeholder="Masukkan reference ID (opsional)"
                  className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                />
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
                          Item ID #{index + 1}
                        </label>
                        <input
                          id={`item_id_${index}`}
                          type="text"
                          value={detail.item_id}
                          onChange={(e) =>
                            handleDetailChange(index, e.target.value)
                          }
                          placeholder="Masukkan Item ID"
                          required
                          className="mt-2 h-11 w-full rounded-lg border border-[#E3E9F2] bg-[#F8FAFE] px-4 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-500/15 outline-none transition-colors"
                        />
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
      `}</style>
    </Layout>
  );
}
