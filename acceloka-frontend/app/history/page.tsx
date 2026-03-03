"use client";

import { useEffect, useState } from "react";
import api from "@/src/lib/api";
import Link from "next/link";

const HistorySkeleton = () => (
  <div className="bg-white border border-slate-200 rounded-[2.2rem] p-8 animate-pulse">
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-6">
        <div className="w-14 h-14 bg-slate-100 rounded-2xl"></div>
        <div className="space-y-2">
          <div className="h-3 w-20 bg-slate-100 rounded"></div>
          <div className="h-7 w-32 bg-slate-100 rounded-lg"></div>
        </div>
      </div>
      <div className="w-10 h-10 bg-slate-100 rounded-full"></div>
    </div>
  </div>
);

export default function HistoryPage() {
  const [headers, setHeaders] = useState<any[]>([]);
  const [details, setDetails] = useState<{ [key: number]: any }>({});
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingBookingId, setEditingBookingId] = useState<number | null>(null);
  const [editPayload, setEditPayload] = useState<any[]>([]);

  const [isRevokeModalOpen, setIsRevokeModalOpen] = useState(false);
  const [revokeData, setRevokeData] = useState<{
    id: number;
    code: string;
    maxQty: number;
    name: string;
  } | null>(null);
  const [revokeQtyInput, setRevokeQtyInput] = useState(1);

  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [userName, setUserName] = useState("Admin Acceloka");

  const fetchAllHeaders = async () => {
    try {
      setLoading(true);
      const response = await api.get("get-all-bookings");
      setHeaders(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setTimeout(() => setLoading(false), 600);
    }
  };

  const fetchBookingDetail = async (id: number) => {
    if (expandedId === id) {
      setExpandedId(null);
      return;
    }
    if (!details[id]) {
      try {
        const response = await api.get(`get-booked-ticket/${id}`);
        setDetails((prev) => ({ ...prev, [id]: response.data }));
      } catch (error) {
        alert("Gagal mengambil detail.");
        return;
      }
    }
    setExpandedId(id);
  };

  const openRevokeModal = (
    bookedTicketId: number,
    ticketCode: string,
    currentQty: number,
    ticketName: string,
  ) => {
    setRevokeData({
      id: bookedTicketId,
      code: ticketCode,
      maxQty: currentQty,
      name: ticketName,
    });
    setRevokeQtyInput(1);
    setIsRevokeModalOpen(true);
  };

  const confirmRevoke = async () => {
    if (!revokeData) return;
    try {
      await api.delete(
        `revoke-ticket/${revokeData.id}/${revokeData.code}/${revokeQtyInput}`,
      );
      alert(`Berhasil membatalkan ${revokeQtyInput} tiket.`);
      setIsRevokeModalOpen(false);
      setDetails({});
      fetchAllHeaders();
      setExpandedId(null);
    } catch (error: any) {
      alert(error.response?.data?.detail || "Gagal membatalkan tiket");
    }
  };

  const openEditModal = (bookingId: number) => {
    const bookingDetail = details[bookingId];
    if (!bookingDetail) return;
    const initialPayload: any[] = [];
    bookingDetail.categories.forEach((cat: any) => {
      cat.tickets.forEach((t: any) => {
        initialPayload.push({
          ticketCode: t.ticketCode,
          ticketName: t.ticketName,
          quantity: t.quantity,
          maxStock: (t.remainingQuantity || 0) + (t.quantity || 0),
        });
      });
    });
    setEditPayload(initialPayload);
    setEditingBookingId(bookingId);
    setIsEditModalOpen(true);
  };

  const handleUpdateBooking = async () => {
    try {
      await api.put(`edit-booked-ticket/${editingBookingId}`, {
        tickets: editPayload.map((p) => ({
          ticketCode: p.ticketCode,
          quantity: p.quantity,
        })),
      });
      alert("Pesanan diperbarui!");
      setIsEditModalOpen(false);
      setDetails({});
      fetchAllHeaders();
      setExpandedId(null);
    } catch (error: any) {
      alert(error.response?.data?.detail || "Gagal update booking");
    }
  };

  useEffect(() => {
    fetchAllHeaders();
  }, []);

  const filteredHeaders = headers.filter((h: any) => {
    const matchesSearch = h.bookingId.toString().includes(searchTerm);
    const matchesDate = filterDate ? h.bookedDate.startsWith(filterDate) : true;
    return matchesSearch && matchesDate;
  });

  return (
    <main className="min-h-screen bg-[#F7F9FA] text-slate-900 font-sans selection:bg-blue-100 relative">
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 w-full transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <span className="font-black text-xl">A</span>
            </div>
            <span className="font-black text-2xl tracking-tighter text-slate-800 uppercase">
              Acceloka
            </span>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-8 font-black text-[11px] uppercase tracking-widest">
              <Link
                href="/"
                className="text-slate-400 hover:text-blue-600 transition flex items-center gap-2 group"
              >
                <img
                  src="https://s-light.tiket.photos/t/01E25EBZS3W0FY9GTG6C42E1SE/rsfit00gsmenlarge1/string/2025/06/24/9d3c5617-2a09-4e9f-9771-daa15153ff35-1750749870195-d485503281bc2eccb03bc241467c6a0d.png"
                  alt="Ikon"
                  className="w-4 h-4 object-contain opacity-40 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                />
                <span>Beli Tiket</span>
              </Link>
              <Link
                href="/history"
                className="text-blue-600 border-b-2 border-blue-600 pb-1 flex items-center gap-2 transition-all hover:opacity-80"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/32/32223.png"
                  alt="Riwayat"
                  className="w-4 h-4 object-contain"
                />
                <span>Riwayat</span>
              </Link>
            </div>

            <div className="hidden md:block w-px h-8 bg-slate-200"></div>

            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-3 hover:bg-slate-50 p-1.5 pr-3 rounded-2xl transition-all active:scale-95 group"
              >
                <div className="text-right hidden sm:block">
                  <p className="text-[9px] font-black text-slate-400 uppercase leading-none mb-1">
                    Welcome back
                  </p>
                  <p className="text-sm font-black text-slate-800 leading-none">
                    {userName}
                  </p>
                </div>
                <div className="w-11 h-11 bg-slate-900 rounded-2xl flex items-center justify-center text-sm font-black text-white shadow-xl shadow-slate-200 group-hover:bg-blue-600 transition-colors">
                  {userName.charAt(0)}
                </div>
                <svg
                  className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${userDropdownOpen ? "rotate-180 text-blue-600" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {userDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setUserDropdownOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-4 w-64 bg-white border border-slate-200 rounded-[2rem] shadow-2xl py-4 z-20 animate-in fade-in zoom-in-95 slide-in-from-top-4">
                    <div className="px-6 py-4 border-b border-slate-50 mb-2">
                      <p className="text-[10px] font-black text-slate-400 uppercase">
                        Signed in as
                      </p>
                      <p className="text-sm font-bold text-slate-900 truncate">
                        admin@acceloka.com
                      </p>
                    </div>
                    <div className="px-2">
                      <button className="w-full text-left px-4 py-3 text-[11px] font-black uppercase text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all flex items-center gap-3">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2.5"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        Profil Saya
                      </button>
                      <button className="w-full text-left px-4 py-3 text-[11px] font-black uppercase text-red-500 hover:bg-red-50 rounded-xl transition-all flex items-center gap-3">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2.5"
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                          />
                        </svg>
                        Keluar
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-10">
        <header className="mb-10">
          <h1 className="text-4xl font-black tracking-tighter text-slate-900 uppercase">
            Riwayat Pesanan
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            Kelola dan pantau semua tiket yang telah Anda pesan.
          </p>
        </header>

        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <div className="relative flex-1 group">
            <input
              type="text"
              placeholder="Cari ID Booking (Contoh: 123)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border-2 border-slate-100 rounded-2xl py-4 px-12 font-bold text-sm focus:border-blue-600 focus:outline-none transition-all shadow-sm group-hover:shadow-md"
            />
            <svg
              className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-600 transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <div className="relative group">
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="bg-white border-2 border-slate-100 rounded-2xl py-4 px-6 font-bold text-sm focus:border-blue-600 focus:outline-none transition-all shadow-sm cursor-pointer group-hover:shadow-md"
            />
            {filterDate && (
              <button
                onClick={() => setFilterDate("")}
                className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full text-[10px] font-black shadow-lg"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="space-y-6">
          {loading ? (
            <>
              <HistorySkeleton />
              <HistorySkeleton />
              <HistorySkeleton />
              <HistorySkeleton />
            </>
          ) : (
            <>
              {filteredHeaders.length === 0 ? (
                <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-20 text-center">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-slate-200"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <p className="font-bold text-slate-400 text-sm uppercase tracking-widest">
                    Pesanan tidak ditemukan
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setFilterDate("");
                    }}
                    className="mt-4 text-blue-600 font-black text-[10px] uppercase underline underline-offset-4"
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                filteredHeaders.map((h: any) => (
                  <div
                    key={h.bookingId}
                    className="group bg-white border border-slate-200 rounded-[2.2rem] overflow-hidden hover:border-blue-200 hover:shadow-xl transition-all duration-300"
                  >
                    <div
                      onClick={() => fetchBookingDetail(h.bookingId)}
                      className="p-8 flex justify-between items-center cursor-pointer hover:bg-slate-50/50"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                          #{h.bookingId}
                        </div>
                        <div>
                          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">
                            Total Transaksi
                          </span>
                          <p className="font-black text-2xl tracking-tighter">
                            Rp {h.totalPrice.toLocaleString("id-ID")}
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${expandedId === h.bookingId ? "rotate-180 bg-slate-900 text-white" : "bg-slate-100 text-slate-400"}`}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="3"
                            d="M19 9l-7 7-7-7"
                          ></path>
                        </svg>
                      </div>
                    </div>

                    {expandedId === h.bookingId && details[h.bookingId] && (
                      <div className="px-8 pb-8 pt-2 bg-slate-50/50 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="flex justify-between items-center my-6">
                          <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">
                            Rincian Item
                          </h3>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openEditModal(h.bookingId);
                            }}
                            className="text-[10px] font-black text-blue-600 bg-white border border-blue-100 px-4 py-2 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                          >
                            EDIT SEMUA KUANTITAS
                          </button>
                        </div>
                        <div className="space-y-4">
                          {details[h.bookingId].categories?.map((cat: any) => (
                            <div key={cat.categoryName} className="space-y-3">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                                {cat.categoryName}
                              </p>
                              <div className="grid gap-3">
                                {cat.tickets.map((t: any) => (
                                  <div
                                    key={t.ticketCode}
                                    className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-100 shadow-sm"
                                  >
                                    <div className="flex items-center gap-5">
                                      <div className="bg-slate-900 text-white w-12 h-12 rounded-xl flex items-center justify-center font-black text-sm shadow-lg shadow-slate-200">
                                        {t.quantity}
                                      </div>
                                      <div>
                                        <p className="font-black text-sm uppercase text-slate-800 tracking-tight">
                                          {t.ticketName}
                                        </p>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
                                          {t.ticketCode} • {t.eventDate}
                                        </p>
                                      </div>
                                    </div>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        openRevokeModal(
                                          h.bookingId,
                                          t.ticketCode,
                                          t.quantity,
                                          t.ticketName,
                                        );
                                      }}
                                      className="text-[10px] font-black text-red-500 bg-red-50 px-4 py-2 rounded-xl hover:bg-red-500 hover:text-white transition-all uppercase tracking-widest"
                                    >
                                      Batalkan
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </>
          )}
        </div>
      </div>

      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsEditModalOpen(false)}
          ></div>
          <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden border border-white">
            <div className="p-8 bg-slate-900 text-white flex justify-between items-center">
              <div>
                <h2 className="text-xl font-black uppercase tracking-tight">
                  Update Kuantitas
                </h2>
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Sesuaikan jumlah tiket pesanan Anda
                </p>
              </div>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-500 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            <div className="p-6 space-y-4 max-h-[50vh] overflow-y-auto bg-slate-50/50">
              {editPayload.map((item, index) => (
                <div
                  key={item.ticketCode}
                  className="p-5 bg-white rounded-[1.8rem] border border-slate-100 shadow-sm"
                >
                  <p className="text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">
                    {item.ticketName}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold text-slate-400 uppercase">
                      Stok: {item.maxStock}
                    </span>
                    <div className="flex items-center gap-3 bg-slate-50 p-1 rounded-xl border border-slate-100">
                      <button
                        onClick={() => {
                          const next = [...editPayload];
                          next[index].quantity = Math.max(
                            1,
                            next[index].quantity - 1,
                          );
                          setEditPayload(next);
                        }}
                        className="w-8 h-8 flex items-center justify-center font-black text-slate-400 hover:text-red-500 transition-colors bg-white rounded-lg shadow-sm border border-slate-100"
                      >
                        -
                      </button>
                      <span className="font-black w-6 text-center text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => {
                          const next = [...editPayload];
                          if (next[index].quantity < item.maxStock) {
                            next[index].quantity += 1;
                            setEditPayload(next);
                          }
                        }}
                        className="w-8 h-8 flex items-center justify-center font-black text-blue-600 hover:bg-blue-600 hover:text-white transition-all bg-white rounded-lg shadow-sm border border-slate-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-8 bg-white border-t border-slate-100 flex flex-col gap-3">
              <button
                onClick={handleUpdateBooking}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
              >
                Simpan Perubahan
              </button>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="w-full text-slate-400 py-2 font-black text-[10px] uppercase tracking-widest hover:text-slate-600 transition-colors"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {isRevokeModalOpen && revokeData && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setIsRevokeModalOpen(false)}
          ></div>
          <div className="relative bg-white w-full max-sm rounded-[2.5rem] shadow-2xl overflow-hidden border border-white p-8 text-center">
            <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
              <svg
                className="w-8 h-8 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                ></path>
              </svg>
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-slate-800">
              Batalkan Tiket?
            </h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 mb-8">
              {revokeData.name}
            </p>

            <div className="bg-slate-50 p-5 rounded-[2rem] border border-slate-100 mb-8">
              <p className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">
                Jumlah yang dibatalkan
              </p>
              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={() =>
                    setRevokeQtyInput((prev) => Math.max(1, prev - 1))
                  }
                  className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm font-black text-xl text-slate-400 hover:text-red-500 transition-all active:scale-90"
                >
                  -
                </button>
                <span className="text-4xl font-black text-slate-900 tracking-tighter">
                  {revokeQtyInput}
                </span>
                <button
                  onClick={() =>
                    setRevokeQtyInput((prev) =>
                      Math.min(revokeData.maxQty, prev + 1),
                    )
                  }
                  className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-900 shadow-lg font-black text-xl text-white hover:bg-blue-600 transition-all active:scale-90"
                >
                  +
                </button>
              </div>
              <p className="text-[9px] font-black text-slate-300 mt-4 uppercase tracking-tighter">
                Maksimal: {revokeData.maxQty} Tiket
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={confirmRevoke}
                className="w-full py-5 bg-red-500 text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-xl shadow-red-100 active:scale-95 transition-all"
              >
                Konfirmasi Pembatalan
              </button>
              <button
                onClick={() => setIsRevokeModalOpen(false)}
                className="w-full py-2 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-600"
              >
                Kembali
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
