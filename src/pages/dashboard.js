import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import axios from "axios";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    total_data: 0,
    total_page: 0,
  });
  const [filters, setFilters] = useState({
    q: "",
    status: "",
    page: 1,
    limit: 10,
  });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }
    fetchItems();
  }, [filters]);

  const fetchItems = async () => {
    try {
      const token = localStorage.getItem("token");
      const params = new URLSearchParams();

      Object.keys(filters).forEach((key) => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });

      const response = await axios.get(`/api/items?${params}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.code === 0) {
        setItems(response.data.data);
        setPagination(response.data.pageInfo);
      }
    } catch (error) {
      console.error("Error fetching items:", error);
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

  const handleStatusFilter = (status) => {
    setFilters({
      ...filters,
      status: status,
      page: 1,
    });
  };

  const handlePageChange = (page) => {
    setFilters({
      ...filters,
      page: page,
    });
  };

  const handleDelete = (item) => {
    setSelectedItem(item);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    // In a real app, you would implement delete API
    console.log("Delete item:", selectedItem.item_id);
    setShowDeleteModal(false);
    setSelectedItem(null);
    fetchItems(); // Refresh data
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      REGISTERED: "bg-blue-100 text-blue-800",
      WASH: "bg-yellow-100 text-yellow-800",
      CLEAN: "bg-green-100 text-green-800",
      STORED: "bg-purple-100 text-purple-800",
      SENT: "bg-orange-100 text-orange-800",
      USED: "bg-red-100 text-red-800",
      DIRT: "bg-gray-100 text-gray-800",
      DEFECT: "bg-red-200 text-red-900",
    };

    return (
      <span
        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
          statusColors[status] || "bg-gray-100 text-gray-800"
        }`}
      >
        {status}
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
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-[22px] md:text-[28px] leading-[30px] md:leading-[36px] font-semibold tracking-normal text-slate-800">
            Daftar Item
          </h1>
          <button
            onClick={() => router.push("/items/create")}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary-500 hover:bg-primary-600 text-white text-[13px] font-medium px-3.5 py-2 transition self-start"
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

        <div className="bg-white rounded-xl shadow-card p-4">
          {/* Filters */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
            <div className="flex gap-3">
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
                  placeholder="Cari item..."
                  value={filters.q}
                  onChange={handleSearch}
                  className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <select
                value={filters.status}
                onChange={(e) => handleStatusFilter(e.target.value)}
                className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Semua Status</option>
                <option value="REGISTERED">REGISTERED</option>
                <option value="WASH">WASH</option>
                <option value="CLEAN">CLEAN</option>
                <option value="STORED">STORED</option>
                <option value="SENT">SENT</option>
                <option value="USED">USED</option>
                <option value="DIRT">DIRT</option>
                <option value="DEFECT">DEFECT</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="custom-table w-full min-w-[800px]">
              <thead className="bg-[#E3E7F4]">
                <tr>
                  <th className="rounded-tl-lg">Item ID</th>
                  <th>Item Type</th>
                  <th>Room</th>
                  <th>Status</th>
                  <th>Wash Count</th>
                  <th>Procurement Date</th>
                  <th>Corporate</th>
                  <th className="rounded-tr-lg">Action</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="text-center py-8 text-slate-500">
                      Tidak ada data item
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.item_id}>
                      <td>
                        <div className="font-medium text-slate-800">
                          {item.item_id}
                        </div>
                      </td>
                      <td>
                        <div>
                          <div className="font-medium text-slate-800">
                            {item.item_types?.name || "-"}
                          </div>
                          <div className="text-xs text-slate-500">
                            {item.item_types?.medical_type || "-"}
                          </div>
                        </div>
                      </td>
                      <td>{item.rooms?.name || "-"}</td>
                      <td>{getStatusBadge(item.status)}</td>
                      <td>{item.wash_count}</td>
                      <td>{formatDate(item.procurement_date)}</td>
                      <td>
                        <div>
                          <div className="font-medium text-slate-800">
                            {item.corporates?.name || "-"}
                          </div>
                          <div className="text-xs text-slate-500">
                            {item.corporates?.code || "-"}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              router.push(`/items/${item.item_id}`)
                            }
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            Detail
                          </button>
                          <button
                            onClick={() =>
                              router.push(`/items/${item.item_id}/edit`)
                            }
                            className="text-green-600 hover:text-green-800 text-sm"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(item)}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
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

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[1100] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setShowDeleteModal(false)}
          ></div>
          <div className="relative bg-white rounded-xl p-6 mx-4 max-w-md w-full">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">
              Yakin ingin menghapus item?
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Item dengan ID {selectedItem?.item_id} akan dihapus permanen.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200"
              >
                Batal
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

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
