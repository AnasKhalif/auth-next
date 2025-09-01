import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import axios from "axios";

export default function ItemTypes() {
  const [itemTypes, setItemTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    total_data: 0,
    total_page: 0,
  });
  const [filters, setFilters] = useState({
    q: "",
    page: 1,
    limit: 10,
  });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchItemTypes();
  }, [filters]);

  const fetchItemTypes = async () => {
    try {
      const token = localStorage.getItem("token");
      const params = new URLSearchParams();

      Object.keys(filters).forEach((key) => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });

      const response = await axios.get(`/api/item-types?${params}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.code === 0) {
        setItemTypes(response.data.data);
        setPagination(response.data.pageInfo);
      }
    } catch (error) {
      console.error("Error fetching item types:", error);
      if (error.response?.status === 401) {
        router.push("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setFilters({
      ...filters,
      q: e.target.value,
      page: 1,
    });
  };

  const handlePageChange = (page) => {
    setFilters({
      ...filters,
      page: page,
    });
  };

  const getMedicalTypeBadge = (type) => {
    return (
      <span
        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
          type === "MEDICAL"
            ? "bg-green-100 text-green-800"
            : "bg-blue-100 text-blue-800"
        }`}
      >
        {type}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto mb-4"></div>
            <p className="text-slate-600">Loading...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Tipe Item">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-[22px] md:text-[28px] leading-[30px] md:leading-[36px] font-semibold tracking-normal text-slate-800">
            Tipe Item
          </h1>
        </div>

        <div className="bg-white rounded-xl shadow-card p-4">
          {/* Search */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
            <h2 className="text-[15px] font-medium text-slate-800">
              Daftar Tipe Item
            </h2>
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.5 16.5 4 4"
                />
              </svg>
              <input
                type="text"
                placeholder="Cari tipe item..."
                value={filters.q}
                onChange={handleSearch}
                className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="custom-table w-full min-w-[800px]">
              <thead className="bg-[#E3E7F4]">
                <tr>
                  <th className="rounded-tl-lg">Nama</th>
                  <th>Size</th>
                  <th>Color</th>
                  <th>Weight (g)</th>
                  <th>Medical Type</th>
                  <th>Specs</th>
                  <th>Corporate</th>
                  <th className="rounded-tr-lg">Created At</th>
                </tr>
              </thead>
              <tbody>
                {itemTypes.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-8 text-slate-500">
                      Tidak ada data tipe item
                    </td>
                  </tr>
                ) : (
                  itemTypes.map((itemType) => (
                    <tr key={itemType.item_type_id}>
                      <td>
                        <div className="font-medium text-slate-800">
                          {itemType.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {itemType.item_type_id}
                        </div>
                      </td>
                      <td>{itemType.size || "-"}</td>
                      <td>{itemType.color || "-"}</td>
                      <td>{itemType.weight.toLocaleString()}</td>
                      <td>{getMedicalTypeBadge(itemType.medical_type)}</td>
                      <td>
                        <div
                          className="max-w-xs truncate"
                          title={itemType.specs}
                        >
                          {itemType.specs || "-"}
                        </div>
                      </td>
                      <td>
                        <div>
                          <div className="font-medium text-slate-800">
                            {itemType.corporates?.name || "-"}
                          </div>
                          <div className="text-xs text-slate-500">
                            {itemType.corporates?.code || "-"}
                          </div>
                        </div>
                      </td>
                      <td>{formatDate(itemType.created_at)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination.total_page > 1 && (
            <div className="flex flex-wrap gap-1 items-center justify-end px-2 sm:px-5 py-5 border-t border-slate-100">
              <button
                onClick={() => handlePageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="h-8 w-8 flex items-center justify-center rounded-md text-slate-400 border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
              >
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m15 6-6 6 6 6"
                  />
                </svg>
              </button>

              {Array.from(
                { length: pagination.total_page },
                (_, i) => i + 1
              ).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`h-8 min-w-8 px-3 rounded-md text-[12px] font-medium border ${
                    pagination.page === page
                      ? "text-white bg-primary-500 border-primary-500"
                      : "text-slate-600 bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.total_page}
                className="h-8 w-8 flex items-center justify-center rounded-md text-slate-600 border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
              >
                <svg
                  className="w-3.5 h-3.5"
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
              </button>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .custom-table th {
          background-color: transparent;
          text-align: left;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
          padding: 12px 16px;
          border-bottom: 1px solid #e2e8f0;
        }
        .custom-table td {
          padding: 12px 16px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 13px;
          background-color: #f6f8fc;
        }
        .custom-table tbody tr:hover {
          background-color: #f8fafc;
        }
        .custom-table tbody tr:hover td {
          background-color: #f8fafc;
        }
      `}</style>
    </Layout>
  );
}
