import { db, esc, url } from "./supabase.js";
import { setCount } from "./counters.js";

const list = document.getElementById("project-list");
const { data, error } = await db
  .from("projects")
  .select("id,title,short_desc,image_url")
  .order("created_at", { ascending: false });

if (error) {
  console.error(error);
  list.innerHTML = '<p class="text-center">Project gagal dimuat.</p>';
} else if (!data.length) {
  list.innerHTML = '<p class="text-center">Belum ada project.</p>';
} else {
  list.innerHTML = data.map((p, i) => `
    <div class="col-md-4 mb-4" data-aos="zoom-in" data-aos-delay="${(i % 3) * 200}">
      <div class="project-card shadow-sm">
        <img src="${url(p.image_url)}" class="card-img-top" alt="${esc(p.title)}">
        <div class="p-3 text-center">
          <h5 class="fw-bold">${esc(p.title)}</h5>
          <p>${esc(p.short_desc)}</p>
          <a href="detail.html?id=${encodeURIComponent(p.id)}" class="btn btn-outline-primary btn-sm mt-2">
            <i class="bi bi-eye"></i> Detail Project
          </a>
        </div>
      </div>
    </div>`).join("");
  setCount("project-count", data.length);
  setCount("stat-projects", data.length);
}
window.AOS?.refreshHard();