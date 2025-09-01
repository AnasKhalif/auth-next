import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import axios from "axios";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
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
    fetchTransactions();
  }, [filters]);

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");
      const params = new URLSearchParams();

      Object.keys(filters).forEach((key) => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });

      const response = await axios.get(`/api/in-transactions?${params}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.code === 0) {
        setTransactions(response.data.data);
        setPagination(response.data.pageInfo);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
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

  const getStatusBadge = (status) => {
    const statusColors = {
      PENDING: "bg-yellow-100 text-yellow-800",
      PROCESSING: "bg-blue-100 text-blue-800",
      COMPLETED: "bg-green-100 text-green-800",
      CANCELLED: "bg-red-100 text-red-800",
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

  const getWashTypeBadge = (type) => {
    return (
      <span
        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
          type === "NORMAL"
            ? "bg-blue-100 text-blue-800"
            : "bg-orange-100 text-orange-800"
        }`}
      >
        {type}
      </span>
    );
  };

  const getInfectiousTypeBadge = (type) => {
    return (
      <span
        className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
          type === "INFECTIOUS"
            ? "bg-red-100 text-red-800"
            : "bg-green-100 text-green-800"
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
    <Layout title="Transaksi">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-[22px] md:text-[28px] leading-[30px] md:leading-[36px] font-semibold tracking-normal text-slate-800">
            Transaksi Masuk
          </h1>
          <button
            onClick={() => router.push("/transactions/create")}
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
            Buat Transaksi
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-card p-4">
          {/* Search */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
            <h2 className="text-[15px] font-medium text-slate-800">
              Daftar Transaksi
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
                placeholder="Cari transaksi..."
                value={filters.q}
                onChange={handleSearch}
                className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="custom-table w-full min-w-[1000px]">
              <thead className="bg-[#E3E7F4]">
                <tr>
                  <th className="rounded-tl-lg">Kode Transaksi</th>
                  <th>Tanggal</th>
                  <th>Total Qty</th>
                  <th>Wash Type</th>
                  <th>Infectious Type</th>
                  <th>Weight (kg)</th>
                  <th>Status</th>
                  <th>Corporate</th>
                  <th className="rounded-tr-lg">Action</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center py-8 text-slate-500">
                      Tidak ada data transaksi
                    </td>
                  </tr>
                ) : (
                  transactions.map((transaction) => (
                    <tr key={transaction.in_transaction_id}>
                      <td>
                        <div className="font-medium text-slate-800">
                          {transaction.code}
                        </div>
                        <div className="text-xs text-slate-500">
                          {transaction.in_transaction_id}
                        </div>
                      </td>
                      <td>{formatDate(transaction.transaction_date)}</td>
                      <td>
                        <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                          {transaction.total_qty} items
                        </span>
                      </td>
                      <td>{getWashTypeBadge(transaction.wash_type)}</td>
                      <td>
                        {getInfectiousTypeBadge(transaction.infectious_type)}
                      </td>
                      <td>
                        <div>
                          <div className="text-sm">
                            {transaction.total_weight}
                          </div>
                          <div className="text-xs text-slate-500">
                            Scales: {transaction.total_weight_scales}
                          </div>
                        </div>
                      </td>
                      <td>{getStatusBadge(transaction.status)}</td>
                      <td>
                        <div>
                          <div className="font-medium text-slate-800">
                            {transaction.corporates?.name || "-"}
                          </div>
                          <div className="text-xs text-slate-500">
                            {transaction.corporates?.code || "-"}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              router.push(
                                `/transactions/${transaction.in_transaction_id}`
                              )
                            }
                            className="text-blue-600 hover:text-blue-800 text-sm"
                          >
                            Detail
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
