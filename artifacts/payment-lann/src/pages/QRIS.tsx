import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import qrisImg from "@assets/IMG_20260504_195152_003_1777895523508.jpg";

interface QRISProps {
  onBack: () => void;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.45, ease: "easeOut" } }),
};

function copyDana() {
  navigator.clipboard.writeText("087776960369").catch(() => {});
  const t = document.getElementById("dana-toast");
  if (t) { t.classList.add("opacity-100"); setTimeout(() => t.classList.remove("opacity-100"), 2200); }
}

export default function QRIS({ onBack }: QRISProps) {
  return (
    <div className="min-h-screen bg-background grid-pattern">
      <div className="max-w-md mx-auto px-4 pb-24">

        {/* Header */}
        <div className="flex items-center gap-4 pt-12 pb-6">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onBack}
            className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center">
            <ArrowLeft size={18} />
          </motion.button>
          <h1 className="text-xl font-bold">QRIS &amp; Info Bayar</h1>
        </div>

        {/* ── FOTO QRIS ── */}
        <motion.div custom={0} variants={cardVariants} initial="hidden" animate="visible" className="mb-4">
          <img
            src={qrisImg}
            alt="QRIS Payment LANN"
            className="w-full rounded-3xl object-cover"
            style={{ boxShadow: "0 8px 40px rgba(0,0,0,.6), 0 0 40px rgba(245,197,24,.08)" }}
          />
        </motion.div>

        {/* ── TELEGRAM GROUP ── */}
        <motion.a
          custom={1} variants={cardVariants} initial="hidden" animate="visible"
          href="https://t.me/+1zw0q5Ax7b4zNmZl"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-4 rounded-2xl border border-blue-400/25 mb-4 transition-all"
          style={{ background: "linear-gradient(135deg,rgba(37,99,235,.12),rgba(37,99,235,.05))" }}
          whileHover={{ scale: 1.01, borderColor: "rgba(96,165,250,.5)" }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#2563eb,#1d4ed8)" }}>
              <Send size={20} className="text-white" style={{ transform: "rotate(-30deg)" }} />
            </div>
            <div>
              <p className="font-bold text-sm text-blue-300">Grup Telegram</p>
              <p className="text-xs text-muted-foreground mt-0.5">Gabung untuk info &amp; order</p>
            </div>
          </div>
          <span className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1.5 rounded-full font-semibold flex-shrink-0">
            GABUNG
          </span>
        </motion.a>

        {/* ── STATUS BANNER ── */}
        <motion.div
          custom={2} variants={cardVariants} initial="hidden" animate="visible"
          onClick={copyDana}
          className="flex items-center justify-between p-4 rounded-2xl border border-emerald-400/25 mb-4 cursor-pointer transition-all"
          style={{ background: "linear-gradient(135deg,rgba(52,211,153,.1),rgba(52,211,153,.05))" }}
          whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
            </span>
            <div>
              <p className="text-emerald-400 font-bold text-sm">[ STATUS: ONLINE ]</p>
              <p className="text-muted-foreground text-xs mt-0.5">Ketuk untuk menyalin nomor DANA</p>
            </div>
          </div>
          <span className="text-xs bg-emerald-400/20 text-emerald-400 px-3 py-1.5 rounded-full font-semibold">SALIN</span>
        </motion.div>

        {/* ── INFO PEMBAYARAN ── */}
        <motion.div custom={3} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-2xl border border-white/7 overflow-hidden mb-3" style={{ background: "#0d1225" }}>
          <div className="flex items-center gap-3 px-5 py-3 border-b border-white/7" style={{ background: "rgba(245,197,24,.05)" }}>
            <span className="text-lg">💳</span>
            <h3 className="font-bold text-sm">INFO PEMBAYARAN</h3>
          </div>
          <div className="p-5 space-y-3">
            {[{ label: "DANA", val: "087776960369" }, { label: "A/N", val: "JAN****" }].map(r => (
              <div key={r.label} className="flex gap-2 text-sm">
                <span className="text-muted-foreground flex-shrink-0">•</span>
                <div><span className="text-muted-foreground">{r.label}: </span><span className="font-semibold">{r.val}</span></div>
              </div>
            ))}
            <div className="flex gap-2 text-sm">
              <span className="text-muted-foreground flex-shrink-0">•</span>
              <div><span className="text-muted-foreground">Metode: </span><span className="font-semibold">WIN? <span className="text-red-400 font-black">TF DANA ONLY! ‼️</span></span></div>
            </div>
            <div className="mt-2 px-3 py-2 rounded-xl text-xs text-muted-foreground italic" style={{ background: "rgba(245,197,24,.04)" }}>
              Solusi Transaksi Aman &amp; Terpercaya
            </div>
          </div>
        </motion.div>

        {/* ── DAFTAR FEE ADMIN ── */}
        <motion.div custom={4} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-2xl border border-white/7 overflow-hidden mb-3" style={{ background: "#0d1225" }}>
          <div className="flex items-center gap-3 px-5 py-3 border-b border-white/7" style={{ background: "rgba(245,197,24,.05)" }}>
            <span className="text-lg">📊</span>
            <h3 className="font-bold text-sm">DAFTAR FEE ADMIN (MC)</h3>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr style={{ background: "rgba(245,197,24,.08)" }}>
                <th className="px-5 py-2 text-left text-amber-400 font-bold tracking-wide">Nominal Transaksi</th>
                <th className="px-5 py-2 text-left text-amber-400 font-bold tracking-wide">Biaya Admin</th>
              </tr>
            </thead>
            <tbody>
              {[["1k — 9k","1k"],["10k — 19k","2k"],["20k — 29k","3k"],["30k — 39k","4k"],["40k — 49k","5k"],["50k — 59k","6k"],["100k — 109k","11k"]].map(([nom, fee], i) => (
                <tr key={nom} style={{ background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,.02)" }}>
                  <td className="px-5 py-2 border-b border-white/4">{nom}</td>
                  <td className="px-5 py-2 border-b border-white/4 font-bold">{fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mx-4 mb-4 mt-3 text-xs text-muted-foreground px-3 py-3 rounded-xl leading-relaxed border-l-4 border-amber-400/40" style={{ background: "rgba(245,197,24,.05)" }}>
            💡 <strong className="text-amber-200">Note:</strong> Transaksi MPL dikenakan biaya tambahan <strong className="text-amber-400">+1k</strong>. Selebihnya? <em>Tanya Admin.</em>
          </div>
        </motion.div>

        {/* ── READ BEFORE TF ── */}
        <motion.div custom={5} variants={cardVariants} initial="hidden" animate="visible"
          className="rounded-2xl border border-white/7 overflow-hidden mb-3" style={{ background: "#0d1225" }}>
          <div className="flex items-center gap-3 px-5 py-3 border-b border-white/7" style={{ background: "rgba(245,197,24,.05)" }}>
            <span className="text-lg">⚠️</span>
            <h3 className="font-bold text-sm">READ BEFORE TF (WAJIB)</h3>
          </div>
          <div className="p-4 space-y-3">
            {[
              { n:"1.", title:"NO REFUND:", body:"Salah nominal atau kelebihan transfer dianggap SEDEKAH." },
              { n:"2.", title:"BUKTI TF:", body:"Wajib kirim screenshot bukti transfer yang sah." },
              { n:"3.", title:"TRX BATAL:", body:"Jika transaksi batal, FEE tetap terpotong (Admin bebas potong fee)." },
              { n:"4.", title:"ANTRI:", body:"Slow respon jika ramai. DILARANG SPAM agar proses lebih cepat." },
            ].map(r => (
              <div key={r.n} className="flex gap-3 text-xs leading-relaxed px-3 py-3 rounded-xl border-l-4 border-amber-400/30" style={{ background: "rgba(255,255,255,.02)" }}>
                <span className="text-amber-400 font-black text-sm flex-shrink-0">{r.n}</span>
                <div><strong>{r.title}</strong> {r.body}</div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Toast */}
      <div id="dana-toast" className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-emerald-400 text-emerald-950 px-6 py-2.5 rounded-full font-bold text-sm opacity-0 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
        ✓ Nomor DANA disalin!
      </div>
    </div>
  );
}
