// Mengisi angka statistik. Untuk elemen ".counter", animasi di script.js
// membaca data-target di setiap langkah, jadi cukup mengubah data-target.
export function setCount(id, n) {
  const el = document.getElementById(id);
  if (!el) return;
  el.dataset.target = n;
  if (el.classList.contains("counter")) setTimeout(() => (el.textContent = n), 2500); // jaga-jaga jika animasi sudah selesai
  else el.textContent = n;
}