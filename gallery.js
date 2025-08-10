
// Expects assets/images.json with [{src, title, caption, year, alt}]
async function loadGallery(manifestPath = "assets/images.json", mountId = "gallery") {
  try {
    const res = await fetch(manifestPath, {cache: "no-store"});
    const images = await res.json();
    const mount = document.getElementById(mountId);
    if (!Array.isArray(images) || !mount) return;

    const frag = document.createDocumentFragment();
    images.forEach(item => {
      const fig = document.createElement("figure");
      const img = document.createElement("img");
      img.loading = "lazy";
      img.src = item.src;
      img.alt = item.alt || item.title || "Artwork";
      fig.appendChild(img);
      if (item.title || item.caption || item.year) {
        const cap = document.createElement("figcaption");
        cap.innerHTML = `<strong>${item.title || ""}</strong>${item.year ? " ("+item.year+")" : ""}${item.caption ? "<br>"+item.caption : ""}`;
        fig.appendChild(cap);
      }
      frag.appendChild(fig);
    });
    mount.appendChild(frag);
  } catch (e) {
    console.error(e);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const wrap = document.getElementById("gallery");
  if (wrap) loadGallery();
});
