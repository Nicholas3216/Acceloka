"use client";

import { useEffect, useState } from "react";
import api from "@/src/lib/api";
import Link from "next/link";

interface Ticket {
  ticketCode: string;
  ticketName: string;
  categoryName: string;
  price: number;
  quota: number;
  eventDate: string;
}

const TicketSkeleton = () => (
  <div className="bg-white border border-slate-200 rounded-[2.2rem] p-3 animate-pulse">
    <div className="flex flex-col md:flex-row md:items-center justify-between p-4 gap-6">
      <div className="flex items-center gap-6 flex-1">
        <div className="w-20 h-20 bg-slate-100 rounded-3xl"></div>
        <div className="flex-1 space-y-3">
          <div className="h-4 w-24 bg-slate-100 rounded"></div>
          <div className="h-7 w-3/4 bg-slate-100 rounded-lg"></div>
          <div className="h-4 w-1/2 bg-slate-100 rounded"></div>
        </div>
      </div>
      <div className="flex items-center gap-12 border-t md:border-t-0 pt-6 md:pt-0 border-slate-100">
        <div className="space-y-2 text-right">
          <div className="h-3 w-12 bg-slate-100 rounded ml-auto"></div>
          <div className="h-8 w-32 bg-slate-100 rounded-lg"></div>
        </div>
        <div className="h-[60px] w-[140px] bg-slate-100 rounded-[1.5rem]"></div>
      </div>
    </div>
  </div>
);

export default function AvailableTicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [categoryName, setCategoryName] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [email, setEmail] = useState("");
  const [isBooking, setIsBooking] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [userName, setUserName] = useState("Admin Acceloka");

  const fetchTickets = async () => {
    setLoading(true);
    try {
      const response = await api.get("get-available-ticket", {
        params: {
          maxPrice: maxPrice || undefined,
          categoryName: categoryName || undefined,
        },
      });
      setTickets(response.data);
    } catch (error) {
      console.error("Gagal mengambil data tiket:", error);
    } finally {
      setTimeout(() => setLoading(false), 600);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const openBookingModal = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setQuantity(1);
    setEmail("");
    setIsModalOpen(true);
  };

  const handleConfirmBook = async () => {
    if (!selectedTicket) return;
    if (!email) {
      alert("Silakan masukkan email pemesan.");
      return;
    }
    
    setIsBooking(true);
    try {
      const payload = {
        tickets: [{ ticketCode: selectedTicket.ticketCode, quantity }],
      };
      const response = await api.post("book-ticket", payload);
      if (response.data.bookingId) {
        localStorage.setItem("lastBookingId", response.data.bookingId);
      }
      alert(`Sukses! Total Bayar: Rp ${response.data.priceSummary.toLocaleString("id-ID")}`);
      setIsModalOpen(false);
      fetchTickets();
    } catch (error: any) {
      alert(`Error: ${error.response?.data?.detail || "Gagal memesan tiket."}`);
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F9FA] text-slate-900 font-sans selection:bg-blue-100 relative">
      <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 w-full transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <span className="font-black text-xl">A</span>
            </div>
            <span className="font-black text-2xl tracking-tighter text-slate-800 uppercase">Acceloka</span>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-8 font-black text-[11px] uppercase tracking-widest">
              <Link href="/" className="text-blue-600 border-b-2 border-blue-600 pb-1 flex items-center gap-2 transition-all hover:opacity-80">
                <img src="https://s-light.tiket.photos/t/01E25EBZS3W0FY9GTG6C42E1SE/rsfit00gsmenlarge1/string/2025/06/24/9d3c5617-2a09-4e9f-9771-daa15153ff35-1750749870195-d485503281bc2eccb03bc241467c6a0d.png" alt="Ikon" className="w-4 h-4 object-contain" />
                <span>Beli Tiket</span>
              </Link>
              <Link href="/history" className="text-slate-400 hover:text-blue-600 transition flex items-center gap-2 group">
                <img src="https://cdn-icons-png.flaticon.com/512/32/32223.png" alt="Riwayat" className="w-4 h-4 object-contain opacity-40 group-hover:opacity-100 transition-opacity grayscale" />
                <span>Riwayat</span>
              </Link>
            </div>

            <div className="hidden md:block w-px h-8 bg-slate-200"></div>

            <div className="relative">
              <button onClick={() => setUserDropdownOpen(!userDropdownOpen)} className="flex items-center gap-3 hover:bg-slate-50 p-1.5 pr-3 rounded-2xl transition-all active:scale-95 group">
                <div className="text-right hidden sm:block">
                  <p className="text-[9px] font-black text-slate-400 uppercase leading-none mb-1">Welcome back</p>
                  <p className="text-sm font-black text-slate-800 leading-none">{userName}</p>
                </div>
                <div className="w-11 h-11 bg-slate-900 rounded-2xl flex items-center justify-center text-sm font-black text-white shadow-xl shadow-slate-200 group-hover:bg-blue-600 transition-colors">
                  {userName.charAt(0)}
                </div>
                <svg className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${userDropdownOpen ? "rotate-180 text-blue-600" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {userDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setUserDropdownOpen(false)}></div>
                  <div className="absolute right-0 mt-4 w-64 bg-white border border-slate-200 rounded-[2rem] shadow-2xl py-4 z-20 animate-in fade-in zoom-in-95 slide-in-from-top-4">
                    <div className="px-6 py-4 border-b border-slate-50 mb-2">
                      <p className="text-[10px] font-black text-slate-400 uppercase">Signed in as</p>
                      <p className="text-sm font-bold text-slate-900 truncate">admin@acceloka.com</p>
                    </div>
                    <div className="px-2">
                      <button className="w-full text-left px-4 py-3 text-[11px] font-black uppercase text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all flex items-center gap-3">Profil Saya</button>
                      <button className="w-full text-left px-4 py-3 text-[11px] font-black uppercase text-red-500 hover:bg-red-50 rounded-xl transition-all flex items-center gap-3">Keluar</button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="relative w-full h-[550px] overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[3000ms] hover:scale-110" style={{ backgroundImage: `url('https://www.ncl.com/adobe/dynamicmedia/deliver/dm-aid--c0371516-feb1-43c5-9e6b-6eb8443e8cd7/ncl-prima-aerial-reyjkavik-iceland-0792-retouched-v3.jpg?preferwebp=true&quality=100')` }}>
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#F7F9FA] via-transparent to-transparent"></div>
        </div>
        <div className="relative max-w-6xl mx-auto h-full flex flex-col justify-center px-10 pb-20">
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter drop-shadow-2xl uppercase">
            Temukan <br /><span className="text-blue-400">Destinasi Impianmu.</span>
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 -mt-24 relative z-20">
        <div className="bg-white/95 backdrop-blur-md shadow-2xl border border-white rounded-[2.5rem] p-2">
          <div className="bg-white rounded-[2.2rem] p-8 flex flex-wrap gap-6 items-end justify-between">
            <div className="flex-1 min-w-[240px]">
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">Harga Maksimal</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400">Rp</span>
                <input type="number" placeholder="Contoh: 1000000" className="w-full bg-slate-50 border border-slate-100 pl-11 pr-4 py-4 rounded-2xl text-slate-800 font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
              </div>
            </div>
            <div className="flex-1 min-w-[240px]">
              <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 ml-2">Pilih Kategori</label>
              <select className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl text-slate-800 font-bold outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer" value={categoryName} onChange={(e) => setCategoryName(e.target.value)}>
                <option value="">Semua Kategori</option>
                <option value="Cinema">Cinema</option>
                <option value="Hotel">Hotel</option>
                <option value="Transportasi Darat">Transportasi Darat</option>
              </select>
            </div>
            <button onClick={fetchTickets} className="bg-blue-600 text-white px-12 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg active:scale-95 uppercase tracking-widest text-sm h-[58px]">Cari Tiket</button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group relative h-52 rounded-[2.5rem] overflow-hidden shadow-xl border border-white cursor-pointer transition-all hover:shadow-2xl hover:-translate-y-1">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSclRaqQrU92PW_8Tqu_XNeLijNBsHMuRKm0w&s" alt="Promo 1" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-6 left-8">
              <span className="bg-blue-600 text-[9px] font-black text-white px-3 py-1 rounded-full uppercase tracking-[0.2em] mb-2 inline-block">Cinema</span>
              <h3 className="text-white font-black text-xl leading-none uppercase tracking-tighter">Iron Man</h3>
            </div>
          </div>
          <div className="group relative h-52 rounded-[2.5rem] overflow-hidden shadow-xl border border-white cursor-pointer transition-all hover:shadow-2xl hover:-translate-y-1">
            <img src="https://www.ahstatic.com/photos/8448_ho_00_p_1024x768.jpg" alt="Promo 2" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-6 left-8">
              <span className="bg-indigo-600 text-[9px] font-black text-white px-3 py-1 rounded-full uppercase tracking-[0.2em] mb-2 inline-block">Hotel</span>
              <h3 className="text-white font-black text-xl leading-none uppercase tracking-tighter">Ibis Hotel Jakarta</h3>
            </div>
          </div>
          <div className="group relative h-52 rounded-[2.5rem] overflow-hidden shadow-xl border border-white cursor-pointer transition-all hover:shadow-2xl hover:-translate-y-1">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrmXzaHa-3KC9-glN5a191je1nrhA-n4-hfw&s" alt="Promo 3" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            <div className="absolute bottom-6 left-8">
              <span className="bg-emerald-600 text-[9px] font-black text-white px-3 py-1 rounded-full uppercase tracking-[0.2em] mb-2 inline-block">Transportasi Darat</span>
              <h3 className="text-white font-black text-xl leading-none uppercase tracking-tighter">Bus Jawa-Sumatra</h3>
            </div>
          </div>
        </div>

        <div className="mt-16 mb-24">
          <div className="flex justify-between items-end mb-8 px-4">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Katalog Tiket</h2>
              <img 
                src="https://s-light.tiket.photos/t/01E25EBZS3W0FY9GTG6C42E1SE/original/mobile-modules/2023/07/05/4a4b2488-dcf7-4263-9cfe-bee1dd063268-1688556772164-fb132be3ccf9b2cf808a415d6b56d0c7.png"
                alt="Logo"
                className="w-10 h-10 object-contain"
              />
            </div>

            {!loading && (
              <div className="text-right">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Available</span>
                <p className="font-bold text-blue-600">{tickets.length} Tiket</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5">
            {loading ? (
              <><TicketSkeleton /><TicketSkeleton /><TicketSkeleton /></>
            ) : (
              tickets.map((t) => (
                <div key={t.ticketCode} className="group bg-white border border-slate-200 rounded-[2.2rem] p-3 hover:border-blue-300 hover:shadow-xl transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between p-4 gap-6">
                    <div className="flex items-center gap-6 flex-1">
                      <div className="w-20 h-20 bg-slate-50 rounded-3xl flex flex-col items-center justify-center border border-slate-100 group-hover:bg-slate-900 transition-colors">
                        <span className="text-[9px] font-black text-slate-400 uppercase">CODE</span>
                        <span className="font-bold text-slate-700 group-hover:text-white text-sm">{t.ticketCode}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-3 py-1 rounded-lg uppercase">{t.categoryName}</span>
                        <h3 className="font-black text-slate-800 text-xl md:text-2xl leading-tight mt-2">{t.ticketName}</h3>
                        <p className="text-slate-400 text-xs font-semibold mt-1">📅 {t.eventDate} | Stok: {t.quota}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-12 border-t md:border-t-0 pt-6 md:pt-0 border-slate-100">
                      <div className="text-left md:text-right">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Harga</span>
                        <p className="font-black text-3xl text-slate-900 tracking-tighter"><span className="text-sm font-bold text-blue-600 mr-1">Rp</span>{t.price.toLocaleString("id-ID")}</p>
                      </div>
                      <button onClick={() => openBookingModal(t)} className="bg-slate-900 text-white px-10 py-5 rounded-[1.5rem] font-black hover:bg-blue-600 transition-all shadow-xl active:scale-95 text-xs uppercase tracking-widest">Pesan Tiket</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-20 mb-24 relative rounded-[3rem] overflow-hidden bg-[#0194f3] p-8 md:p-16 text-white shadow-2xl shadow-blue-200">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tighter">Dapatkan info terbaru seputar tips perjalanan & promo spesial.</h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                    type="email" 
                    placeholder="Masukkan alamat emailmu" 
                    className="flex-1 px-8 py-5 rounded-2xl bg-white text-slate-900 font-bold outline-none placeholder:text-slate-400" 
                />
                <button className="bg-[#ff5e1f] hover:bg-[#e54d16] px-10 py-5 rounded-2xl font-black transition-all shadow-xl active:scale-95 uppercase tracking-widest text-xs whitespace-nowrap">Berlangganan</button>
              </div>
            </div>
            
            <div className="lg:ml-auto w-full max-w-[520px]">
              <div className="bg-white/10 backdrop-blur-xl rounded-[3rem] p-10 border border-white/20 shadow-inner">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-1 space-y-4">
                    <p className="font-black text-2xl leading-tight">Semua pesanan dalam genggaman. Pakai Acceloka.</p>
                    <div className="flex flex-wrap gap-3 pt-4">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/2560px-Google_Play_Store_badge_EN.svg.png" className="h-10 object-contain cursor-pointer" alt="Play Store" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/2560px-Download_on_the_App_Store_Badge.svg.png" className="h-10 object-contain cursor-pointer" alt="App Store" />
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-[2rem] shadow-2xl shrink-0">
                     <img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=Acceloka" alt="QR" className="w-24 h-24" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && selectedTicket && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-1">{selectedTicket.categoryName}</span>
                  <h2 className="text-2xl font-black text-slate-900 leading-tight uppercase">{selectedTicket.ticketName}</h2>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-300 hover:text-slate-600 transition-colors text-2xl">×</button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Email Pemesan</label>
                  <input 
                    type="email" 
                    placeholder="nama@email.com" 
                    className="w-full bg-white border border-slate-200 px-6 py-4 rounded-2xl text-slate-800 font-bold outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Jumlah Tiket</label>
                  <div className="flex items-center justify-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-14 h-12 bg-white rounded-xl shadow-sm border border-slate-100 font-bold text-xl hover:bg-red-50 hover:text-red-500 transition-all active:scale-90">-</button>
                    <input type="number" className="w-12 bg-transparent text-center font-black text-xl outline-none" value={quantity} readOnly />
                    <button onClick={() => setQuantity(Math.min(selectedTicket.quota, quantity + 1))} className="w-14 h-12 bg-white rounded-xl shadow-sm border border-slate-100 font-bold text-xl hover:bg-blue-50 hover:text-blue-600 transition-all active:scale-90">+</button>
                  </div>
                  <p className="text-[10px] text-center text-slate-400 mt-2 font-bold">Maksimal tersedia: {selectedTicket.quota} tiket</p>
                </div>
                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Total Pembayaran</span>
                  <p className="text-3xl font-black text-blue-600 tracking-tighter"><span className="text-sm mr-1">Rp</span>{(selectedTicket.price * quantity).toLocaleString("id-ID")}</p>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <button onClick={handleConfirmBook} disabled={isBooking} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-lg shadow-blue-200 transition-all active:scale-[0.98] disabled:opacity-50">{isBooking ? "Memproses..." : "Konfirmasi Pesanan"}</button>
                <button onClick={() => setIsModalOpen(false)} className="w-full bg-transparent text-slate-400 py-3 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:text-slate-600 transition-colors">Batal</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}