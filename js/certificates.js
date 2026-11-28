import { db, esc, url } from "./supabase.js";
import { setCount } from "./counters.js";

const list = document.getElementById("cert-list");
const { data, error } = await db
  .from("certificates")
  .select("id,title,issuer,image_url")
  .order("created_at", { ascending: false });

if (error) {
  console.error(error);
  list.innerHTML = '<p class="text-center">Sertifikat gagal dimuat.</p>';
} else if (!data.length) {
  list.innerHTML = '<p class="text-center">Belum ada sertifikat.</p>';
} else {
  list.innerHTML = data.map((c) => `
    <div class="col-md-4 mb-4">
      <div class="project-card shadow-sm">
        <img src="${url(c.image_url)}" class="card-img-top" alt="${esc(c.title)}">
        <div class="p-3 text-center">
          <h6 class="fw-bold">${esc(c.title)}</h6>
          <p>${esc(c.issuer)}</p>
          <a href="#" class="btn btn-outline-success btn-sm" data-cert="${url(c.image_url)}">
            <i class="bi bi-award"></i> Lihat Sertifikat
          </a>
        </div>
      </div>
    </div>`).join("");
  list.addEventListener("click", (e) => {
    const a = e.target.closest("[data-cert]");
    if (a) window.openCert(e, a.dataset.cert); // modal dari script.js
  });
  setCount("cert-count", data.length);
  setCount("stat-certs", data.length);
}