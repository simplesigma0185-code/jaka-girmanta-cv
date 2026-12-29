// Toggle style  Switcher
document.addEventListener("DOMContentLoaded", () => {
  const styleSwitcher = document.querySelector(".styleSwitcher");
  const styleToggler = document.querySelector(".styleSwitchToggler");
  const colorButtons = document.querySelectorAll(".color-btn");
  // const nightMode = document.querySelector("#moon");
  // const sunMode = document.querySelector("#sun");
  const nightMode = document.querySelector("#moon");
  const sunMode = document.querySelector("#sun");
  //const styleSwitcherToggle = document.querySelector(".setting");

  // =========================================
  // 1. BUKA / TUTUP PANEL PILIHAN WARNA
  // =========================================
  styleToggler?.addEventListener("click", () => {
    styleSwitcher?.classList.toggle("open");
  });

  // Tutup panel warna otomatis saat halaman di-scroll
  window.addEventListener("scroll", () => {
    if (styleSwitcher?.classList.contains("open")) {
      styleSwitcher.classList.remove("open");
    }
  });

  // =========================================
  // 2. FUNGSI & PENYIMPANAN WARNA AKSEN
  // =========================================
  function applyAccentColor(color) {
    document.body.setAttribute("data-accent", color);

    // Tandai lingkaran warna yang aktif
    colorButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-color") === color);
    });
  }

  // Muat warna aksen tersimpan (default: yellow)
  const savedAccent = localStorage.getItem("jg-accent") || "yellow";
  applyAccentColor(savedAccent);

  // Event klik pada masing-masing tombol warna
  colorButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedColor = btn.getAttribute("data-color");
      applyAccentColor(selectedColor);
      localStorage.setItem("jg-accent", selectedColor);
    });
  });

  // Fungsi untuk menerapkan tampilan mode gelap atau terang
  function applyTheme(theme) {
    if (theme === "dark") {
      document.body.classList.add("dark-mode");
      nightMode?.classList.add("checked");
      sunMode?.classList.add("checked");
    } else {
      document.body.classList.remove("dark-mode");
      nightMode?.classList.remove("checked");
      sunMode?.classList.remove("checked");
    }
  }

  // 1. Cek tema tersimpan saat halaman dibuka / reload / pindah page
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    applyTheme(savedTheme);
  }

  // 2. Event saat tombol bulan (#moon) diklik
  nightMode?.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    nightMode.classList.toggle("checked", isDark);
    sunMode?.classList.toggle("checked", isDark);

    // Simpan status terbaru ke localStorage
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  // 3. Event saat tombol matahari (#sun) diklik
  sunMode?.addEventListener("click", () => {
    applyTheme("light");
    localStorage.setItem("theme", "light");
  });
});
