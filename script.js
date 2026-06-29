// ================================================================
// SCRIPT.JS — Kalkulator Wisata Aceh
// Tugas Praktik Mandiri: Upgrade Sistem Kalkulator
// ================================================================

// ── Konstanta Bisnis ─────────────────────────────────────────────
const HARGA_ASURANSI   = 50000;   // per orang
const HARGA_FOTOGRAFER = 300000;  // per hari
const DISKON_PROMO     = 150000;
const KODE_VALID       = "ACEHHEBAT";

// ── Format Rupiah ────────────────────────────────────────────────
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// ── 1. Disabled Logic ────────────────────────────────────────────
// Menggunakan event 'input' agar checkbox merespons setiap ketikan
document.getElementById("lama-hari")
  .addEventListener("input", cekStatusFotografer);

function cekStatusFotografer() {
  const hari         = parseInt(document.getElementById("lama-hari").value) || 0;
  const cbFotografer = document.getElementById("cek-fotografer");

  if (hari >= 2) {
    // Aktifkan: fotografer tersedia
    cbFotografer.disabled = false;
  } else {
    // Kunci: fotografer tidak tersedia, paksa uncheck
    cbFotografer.disabled = true;
    cbFotografer.checked  = false;
  }
}

// ── 2. Hitung Estimasi (fungsi utama) ────────────────────────────
function hitungEstimasi() {
  const errorEl  = document.getElementById("error-msg");
  const hasilBox = document.getElementById("hasil-box");

  // Ambil nilai input
  const hargaPaket  = parseInt(document.getElementById("paket").value)        || 0;
  const jumlahOrang = parseInt(document.getElementById("jumlah-orang").value) || 0;
  const lamaHari    = parseInt(document.getElementById("lama-hari").value)    || 0;

  // Validasi input wajib
  if (!hargaPaket || jumlahOrang < 1 || lamaHari < 1) {
    errorEl.style.display  = "block";
    hasilBox.style.display = "none";
    return;
  }
  errorEl.style.display = "none";

  // ── Urutan Matematika yang Benar ─────────────────────────────

  // (a) Sub-total Tiket
  const subTotalTiket = hargaPaket * jumlahOrang * lamaHari;

  // (b) Sub-total Layanan Tambahan
  // Menggunakan properti .checked untuk cek apakah checkbox dicentang
  let subTotalLayanan = 0;
  let biayaAsuransi   = 0;
  let biayaFotografer = 0;

  if (document.getElementById("cek-asuransi").checked) {
    biayaAsuransi   = HARGA_ASURANSI * jumlahOrang; // per orang
    subTotalLayanan += biayaAsuransi;
  }
  if (document.getElementById("cek-fotografer").checked) {
    biayaFotografer = HARGA_FOTOGRAFER * lamaHari;  // per hari
    subTotalLayanan += biayaFotografer;
  }

  // (c) Validasi kode promo — case-insensitive dengan .toUpperCase()
  const inputPromo  = document.getElementById("kode-promo").value.toUpperCase();
  const promoValid  = (inputPromo === KODE_VALID);
  const potonganPromo = promoValid ? DISKON_PROMO : 0;

  // (d) Total akhir — batas aman: tidak boleh negatif
  let totalBayar = subTotalTiket + subTotalLayanan - potonganPromo;
  if (totalBayar < 0) totalBayar = 0;

  // ── Tampilkan Rincian ke DOM ──────────────────────────────────

  // Sub-total tiket
  document.getElementById("res-tiket").textContent =
    formatRupiah(subTotalTiket) +
    ` (${formatRupiah(hargaPaket)} × ${jumlahOrang} org × ${lamaHari} hari)`;

  // Baris asuransi
  const rowAsuransi = document.getElementById("row-res-asuransi");
  if (biayaAsuransi > 0) {
    document.getElementById("res-asuransi").textContent =
      formatRupiah(biayaAsuransi) + ` (${formatRupiah(HARGA_ASURANSI)} × ${jumlahOrang} org)`;
    rowAsuransi.style.display = "flex";
  } else {
    rowAsuransi.style.display = "none";
  }

  // Baris fotografer
  const rowFotografer = document.getElementById("row-res-fotografer");
  if (biayaFotografer > 0) {
    document.getElementById("res-fotografer").textContent =
      formatRupiah(biayaFotografer) + ` (${formatRupiah(HARGA_FOTOGRAFER)} × ${lamaHari} hari)`;
    rowFotografer.style.display = "flex";
  } else {
    rowFotografer.style.display = "none";
  }

  // Sub-total layanan
  const rowAddonTotal = document.getElementById("row-res-addon-total");
  if (subTotalLayanan > 0) {
    document.getElementById("res-addon-total").textContent = formatRupiah(subTotalLayanan);
    rowAddonTotal.style.display = "flex";
  } else {
    rowAddonTotal.style.display = "none";
  }

  // Potongan promo
  const rowPromo = document.getElementById("row-res-promo");
  if (promoValid) {
    document.getElementById("res-promo").textContent = `− ${formatRupiah(potonganPromo)}`;
    rowPromo.style.display = "flex";
  } else {
    rowPromo.style.display = "none";
  }

  // Total akhir
  document.getElementById("res-total").textContent = formatRupiah(totalBayar);

  // Tampilkan kotak hasil
  hasilBox.style.display = "block";
}