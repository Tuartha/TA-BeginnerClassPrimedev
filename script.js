const blogsData = [
  {
    id: 1,
    title: "Kasus Timothy Ronald: Edukasi Kripto atau Dugaan Pencucian Uang?",
    description: "Dunia finansial Indonesia gempar dengan pemeriksaan 'Raja Kripto' Timothy Ronald. Apakah ini sekadar pemeriksaan pajak biasa atau ada indikasi money laundering?",
    fullContent: "Timothy Ronald baru-baru ini menjadi pusat perhatian setelah rumor pemeriksaan oleh pihak berwenang terkait sumber kekayaannya. Sebagai pendiri Akademi Crypto, ia sering memamerkan gaya hidup mewah yang memicu kecurigaan netizen.\n\nIsu pencucian uang (money laundering) menjadi topik hangat karena aliran dana yang dianggap tidak wajar dari beberapa aset kripto. Timothy sendiri membantah hal tersebut dan menyatakan bahwa ia taat pajak. Namun, spekulasi terus berkembang di platform X dan TikTok mengenai keterkaitannya dengan sindikat judi online internasional.\n\nAnalisis pakar hukum menyebutkan bahwa bisnis edukasi finansial seringkali menjadi tameng untuk aktivitas ilegal jika tidak memiliki izin yang jelas dari Bappebti. Hingga saat ini, status hukum Timothy masih menjadi tanda tanya besar bagi para pengikutnya.",
    category: "FINANCIAL",
    date: "01/15/2026",
    author: "I Putu Gunartajaya",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Fenomena Cek Khodam Online: Mengapa Netizen Indonesia Tergila-Gila?",
    description: "Dari TikTok Live hingga aplikasi khusus, tren cek khodam nama sedang merajai media sosial. Mengapa hal mistis versi digital ini bisa viral?",
    fullContent: "Tren 'Cek Khodam' menunjukkan betapa kuatnya budaya mistis yang berpadu dengan teknologi di Indonesia. Pengguna cukup menuliskan nama mereka di kolom komentar live streaming untuk mengetahui 'sosok pelindung' mereka, mulai dari Macan Putih hingga Rawon Setan.\n\nPsikolog berpendapat bahwa fenomena ini adalah bentuk 'escapism' atau pelarian dari stres sehari-hari. Meskipun dianggap hiburan belaka, beberapa pihak memperingatkan potensi kebocoran data pribadi melalui nama lengkap yang diberikan secara sukarela di platform publik.",
    category: "TRENDING",
    date: "01/12/2026",
    author: "I Putu Gunartajaya",
    image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Kontroversi Stand-Up Comedy: Batasan Kritik dan Penghinaan",
    description: "Kasus hukum yang menyeret beberapa komika seperti Pandji Pragiwaksono dan lainnya kembali membuka debat: Di mana batas antara komedi dan delik aduan?",
    fullContent: "Pandji Pragiwaksono seringkali berurusan dengan sensitivitas publik terkait materi komedinya yang berani menyentuh isu politik dan agama. Di Indonesia, keberadaan UU ITE membuat para komika harus ekstra hati-hati dalam merangkai kata.\n\nDebat mengenai 'Freedom of Speech' vs 'Hate Speech' terus berlanjut. Banyak yang mendukung komika sebagai kontrol sosial, namun tidak sedikit yang menganggap materi mereka melampaui norma kesopanan timur. Hal ini memicu diskusi panjang tentang perlunya revisi pasal-pasal karet dalam hukum digital kita.",
    category: "SOCIETY",
    date: "01/10/2026",
    author: "I Putu Gunartajaya",
    image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Judi Online di Indonesia: Darurat Nasioanl di Balik Layar HP",
    description: "Perang melawan judi online terus digencarkan. Bagaimana skema promosi lewat influencer dan dampak sosialnya terhadap ekonomi keluarga?",
    fullContent: "Pemerintah Indonesia melalui Kominfo telah memblokir jutaan situs judi online, namun 'bisnis haram' ini terus bermutasi. Penggunaan rekening bank luar negeri dan kripto membuat pelacakan menjadi sangat sulit.\n\nDampak yang paling nyata adalah kemiskinan mendadak di kalangan menengah ke bawah. Banyak kasus kriminal bermula dari jeratan hutang judi online. Edukasi literasi digital kini bukan lagi pilihan, melainkan kewajiban bagi setiap keluarga di Indonesia.",
    category: "CRIME",
    date: "01/08/2026",
    author: "I Putu Gunartajaya",
    image: "https://media.istockphoto.com/id/2190834249/id/foto/pria-memeriksa-hasil-olahraga-di-layar-perangkat-seluler.jpg?s=2048x2048&w=is&k=20&c=GW5UW_OMk5WOnOLz2It2DyP_UAK3qf_4G-tBjHKQuOg=",
  },
  {
    id: 5,
    title: "AI VS Pekerja Kreatif: Nasib Desainer Grafis di Era Generative AI",
    description: "Dengan munculnya Midjourney dan Sora, apakah profesi desainer dan editor video di Indonesia akan punah atau justru terbantu?",
    fullContent: "Industri kreatif di Jakarta dan kota-kota besar lainnya sedang beradaptasi dengan cepat terhadap teknologi AI. Banyak agensi mulai menggunakan AI untuk memangkas waktu produksi hingga 70%.\n\nNamun, isu hak cipta (copyright) menjadi kendala utama karena belum ada regulasi yang mengatur penggunaan aset hasil AI untuk kebutuhan komersial di Indonesia. Seniman lokal kini dituntut untuk memiliki 'nilai tambah' yang tidak bisa ditiru oleh algoritma, seperti rasa dan konteks budaya lokal.",
    category: "TECH",
    date: "01/05/2026",
    author: "I Putu Gunartajaya",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Boikot Produk Pro-Israel: Dampak Ekonomi dan Perubahan Perilaku Konsumen",
    description: "Gerakan boikot di Indonesia menyebabkan penurunan signifikan pada penjualan beberapa brand global. Bagaimana brand lokal mengambil kesempatan ini?",
    fullContent: "Aksi boikot sebagai bentuk solidaritas terhadap Palestina telah mengubah peta bisnis di Indonesia. Brand kopi lokal, kosmetik lokal, dan restoran cepat saji dalam negeri mengalami kenaikan omzet yang luar biasa.\n\nKonsumen Indonesia kini lebih selektif dan cenderung mencari tahu latar belakang sebuah perusahaan sebelum membeli. Hal ini memaksa brand besar untuk melakukan kampanye klarifikasi yang masif demi mempertahankan pasar mereka di tanah air.",
    category: "ECONOMY",
    date: "01/03/2026",
    author: "I Putu Gunartajaya",
    image: "https://images.unsplash.com/photo-1699380309667-a202c5f4a8d9?q=80&w=2189&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    title: "Kualitas Udara Jakarta : Solusi Pemerintah VS Kenyataan di Lapangan",
    description: "Jakarta kembali masuk daftar kota paling polusi di dunia. Mengapa kebijakan WFH dan uji emisi belum memberikan hasil signifikan?",
    fullContent: "Masalah polusi udara bukan lagi isu tahunan, tapi sudah menjadi krisis harian bagi warga Jabodetabek. Peningkatan kasus ISPA memaksa banyak orang untuk kembali menggunakan masker di luar ruangan.\n\nPeralihan ke kendaraan listrik (EV) yang digaungkan pemerintah masih terbentur harga yang mahal dan infrastruktur charging station yang belum merata. Perlu ada langkah radikal dalam pembenahan transportasi publik demi udara yang lebih bersih.",
    category: "ENVIRONMENT",
    date: "01/01/2026",
    author: "I Putu Gunartajaya",
    image: "https://images.unsplash.com/photo-1599059021750-82716ae2b661?w=800&h=600&fit=crop",
  },
  {
    id: 8,
    title: "Viral Gaya Hidup 'Frugal Living': Tren Hemat Atau Karena Gaji Stagnan?",
    description: "Banyak generasi Z di Indonesia mulai menerapkan gaya hidup hemat ekstrem. Apakah ini strategi finansial atau bentuk kepasrahan terhadap biaya hidup?",
    fullContent: "Frugal living menjadi tren di tengah meningkatnya harga kebutuhan pokok dan pajak di Indonesia. Banyak orang berbagi tips makan sehat hanya dengan Rp15.000 per hari di media sosial.\n\nPara ahli ekonomi melihat ini sebagai respons cerdas terhadap ketidakpastian ekonomi global. Namun, ada kekhawatiran jika tren ini dilakukan secara berlebihan akan menurunkan daya beli nasional yang menjadi motor penggerak ekonomi Indonesia.",
    category: "LIFESTYLE",
    date: "12/28/2025",
    author: "I Putu Gunartajaya",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop",
  },
];

let currentPage = 1;
let blogsPerPage = 6;
let filteredBlogs = [...blogsData];
let currentCategory = "all";
let searchTerm = "";

const categories = ["ALL", ...new Set(blogsData.map((blog) => blog.category))];

document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderBlogs();
  setupSearchListener();
  checkDeepLink();
});

function checkDeepLink() {
    const hash = window.location.hash; // Mengambil #blog-3
    if (hash && hash.startsWith('#blog-')) {
        const blogId = parseInt(hash.replace('#blog-', ''));
        if (blogId) {
            showArticleDetail(blogId);
        }
    }
}

function renderCategories() {
  const categoryButtons = document.getElementById("category-buttons");
  categoryButtons.innerHTML = categories
    .map(
      (cat) => `
                <button onclick="filterByCategory('${cat}')" class="${
        cat === "ALL" ? "active" : ""
      }" data-category="${cat}">
                    ${cat}
                </button>
            `
    )
    .join("");
}

function setupSearchListener() {
  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value.toLowerCase();
    filterBlogs();
  });
}

function filterByCategory(category) {
  currentCategory = category;

  document.querySelectorAll(".category-buttons button").forEach((btn) => {
    btn.classList.remove("active");
    if (btn.dataset.category === category) {
      btn.classList.add("active");
    }
  });

  filterBlogs();
}

function filterBlogs() {
  const cleanSearchTerm = searchTerm.trim().toLowerCase();

  filteredBlogs = blogsData.filter((blog) => {
    const matchCategory =
      currentCategory.toUpperCase() === "ALL" || 
      blog.category.toUpperCase() === currentCategory.toUpperCase();

    const matchSearch =
      blog.title.toLowerCase().includes(cleanSearchTerm) ||
      blog.description.toLowerCase().includes(cleanSearchTerm) ||
      blog.category.toLowerCase().includes(cleanSearchTerm);

    return matchCategory && matchSearch;
  });

  currentPage = 1;
  renderBlogs();
}

function renderBlogs() {
  const blogGrid = document.getElementById("blog-grid");

  if (filteredBlogs.length === 0) {
    blogGrid.innerHTML =
      '<div class="no-results"><i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem;"></i><p>No articles found</p></div>';
    document.getElementById("pagination").innerHTML = "";
    return;
  }

  const startIndex = (currentPage - 1) * blogsPerPage;
  const endIndex = startIndex + blogsPerPage;
  const blogsToShow = filteredBlogs.slice(startIndex, endIndex);

  blogGrid.innerHTML = blogsToShow
    .map(
      (blog) => `
                <article class="card" onclick="showArticleDetail(${blog.id})">
                    <div class="image-wrapper">
                        <img src="${blog.image}" alt="${blog.title}" loading="lazy">
                        <span class="badge">${blog.category}</span>
                    </div>
                    <div class="card-content">
                        <h2>${blog.title}</h2>
                        <p>${blog.description}</p>
                        <div class="card-footer">
                            <span class="date">
                                <i class="fas fa-calendar"></i> ${blog.date}
                            </span>
                            <button class="share-icon-btn" onclick="shareBlog(${blog.id})" title="Share Post">
                                <i class="fas fa-share-nodes"></i>
                            </button>
                        </div>
                    </div>
                </article>
            `
    )
    .join("");

  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const pagination = document.getElementById("pagination");

  if (totalPages <= 1) {
    pagination.innerHTML = "";
    return;
  }

  let paginationHTML = "";

  paginationHTML += `
                <button onclick="changePage(${currentPage - 1})" ${
    currentPage === 1 ? "disabled" : ""
  } aria-label="Previous page">
                    <i class="fas fa-chevron-left"></i> Previous
                </button>
            `;

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      paginationHTML += `
                        <button class="${
                          i === currentPage ? "active" : ""
                        }" onclick="changePage(${i})" aria-label="Page ${i}">
                            ${i}
                        </button>
                    `;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      paginationHTML += '<button disabled aria-label="More pages">...</button>';
    }
  }

  paginationHTML += `
                <button onclick="changePage(${currentPage + 1})" ${
    currentPage === totalPages ? "disabled" : ""
  } aria-label="Next page">
                    Next <i class="fas fa-chevron-right"></i>
                </button>
            `;

  pagination.innerHTML = paginationHTML;
}

function changePage(page) {
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  if (page < 1 || page > totalPages) return;

  currentPage = page;
  renderBlogs();
}

function showArticleDetail(blogId) {
  const blog = blogsData.find((b) => b.id === blogId);
  if (!blog) return;

  document.getElementById("blog-list").classList.add("hidden");
  document.getElementById("home").classList.add("hidden");

  const articleDetail = document.getElementById("article-detail");
  articleDetail.innerHTML = `
                <div class="detail-header">
                    <button class="back-btn" onclick="showHome()">
                        <i class="fas fa-arrow-left"></i>
                        Back to Blog
                    </button>
                    <h1 class="detail-title">${blog.title}</h1>
                    <div class="detail-meta">
                        <span><i class="fas fa-user"></i> ${blog.author}</span>
                        <span><i class="fas fa-calendar"></i> ${
                          blog.date
                        }</span>
                        <span><i class="fas fa-folder"></i> ${
                          blog.category
                        }</span>
                    </div>
                </div>
                <img src="${blog.image}" alt="${blog.title}" class="main-image">
                <div class="content-section">
                    ${blog.fullContent
                      .split("\n\n")
                      .map((para) => `<p>${para}</p>`)
                      .join("")}

                    <div class="detail-share-section">
                        <h4>Enjoyed this post? Share it with others!</h4>
                        <button class="btn-share-large" onclick="shareBlog(${blog.id})">
                            <i class="fas fa-share-nodes"></i> Share This Article
                        </button>
                    </div>
                </div>
            `;

  articleDetail.classList.add("active");
  if (window.history && window.history.pushState) {
    window.history.pushState({ blogId: blogId }, blog.title, `#blog-${blogId}`);
  }
}

async function shareBlog(blogId) {
    const blog = blogsData.find(b => b.id === blogId);
    const shareUrl = `${window.location.origin}${window.location.pathname}#blog-${blogId}`;
    const shareData = {
        title: blog.title,
        text: blog.description,
        url: shareUrl
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else {
            await navigator.clipboard.writeText(shareUrl);
            alert("Link artikel berhasil disalin!");
        }
    } catch (err) {
        console.log("Gagal berbagi:", err);
    }
}

function showHome() {
  document.getElementById("blog-list").classList.remove("hidden");
  document.getElementById("home").classList.remove("hidden");
  document.getElementById("article-detail").classList.remove("active");

  if (window.history && window.history.pushState) {
    window.history.pushState({}, "PoyBlog", "#home");
  }
}

function showRandomBlog() {
    const randomIndex = Math.floor(Math.random() * blogsData.length);
    const randomBlog = blogsData[randomIndex];

    filteredBlogs = [randomBlog];
    currentPage = 1;
    currentCategory = "RANDOM"; 
    document.querySelectorAll(".category-buttons button").forEach((btn) => {
        btn.classList.remove("active");
    });

    renderBlogs();
    const blogListSection = document.getElementById("blog-list");
    if (blogListSection) {
        blogListSection.scrollIntoView({ behavior: "smooth" });
    }
}

function toggleMobileMenu() {
  const navLinks = document.getElementById("nav-links");
  navLinks.classList.toggle("active");
}

window.addEventListener("popstate", (event) => {
  if (event.state && event.state.blogId) {
    showArticleDetail(event.state.blogId);
  } else {
    showHome();
  }
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("nav-links").classList.remove("active");
  });
});
