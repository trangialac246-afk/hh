// 1. Dữ liệu phim mẫu
const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genres: ["Hành động", "Khoa học"],
    poster: "images/p1.jpg", // Tên file ảnh phải là p1.jpg
    director: "Christopher Nolan",
    actors: "Leonardo DiCaprio",
    desc: "Một kẻ trộm có khả năng đi vào giấc mơ...",
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genres: ["Hành động", "Tội phạm"],
    poster: "images/p2.jpg", // Tên file ảnh phải là p2.jpg
    director: "Christopher Nolan",
    actors: "Christian Bale",
    desc: "Cuộc đối đầu huyền thoại giữa Batman và Joker...",
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    genres: ["Khoa học", "Phiêu lưu"],
    poster: "images/p3.jpg", // Tên file ảnh phải là p3.jpg
    director: "Christopher Nolan",
    actors: "Matthew McConaughey",
    desc: "Hành trình cứu nhân loại xuyên không gian...",
  },
  {
    id: 4,
    title: "Parasite",
    year: 2019,
    genres: ["Tâm lý", "Kịch tính"],
    poster: "images/p4.jpg", // Tên file ảnh phải là p4.jpg
    director: "Bong Joon-ho",
    actors: "Song Kang-ho",
    desc: "Sự phân hóa giàu nghèo đầy ám ảnh...",
  },
];

// 2. Truy vấn DOM
const movieGrid = document.getElementById("movie-grid");
const genreContainer = document.getElementById("genre-filters");
const searchInput = document.getElementById("search-input");
const themeToggle = document.getElementById("theme-toggle");
const modal = document.getElementById("movie-modal");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.querySelector(".close-btn");

// 3. Dark Mode Logic
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.innerText = isDark ? "Chế độ sáng" : "Chế độ tối";
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.innerText = "Chế độ sáng";
}

// 4. Khởi tạo Thể loại (Genre Checkboxes)
const allGenres = [...new Set(movies.flatMap((m) => m.genres))];
allGenres.forEach((genre) => {
  genreContainer.innerHTML += `
        <label style="display:block; margin: 5px 0; cursor:pointer;">
            <input type="checkbox" value="${genre}" class="genre-checkbox"> ${genre}
        </label>
    `;
});

// 5. Hàm Hiển thị Phim
function renderMovies(data) {
  movieGrid.innerHTML = data
    .map(
      (m) => `
        <div class="movie-card" onclick="openModal(${m.id})">
            <img src="${m.poster}" alt="${m.title}">
            <div class="movie-card-info">
                <h4>${m.title}</h4>
                <p>${m.year} • ${m.genres[0]}</p>
            </div>
        </div>
    `,
    )
    .join("");
}

// 6. Logic Lọc Đồng Thời (Tìm kiếm + Checkbox)
function handleFilter() {
  const keyword = searchInput.value.toLowerCase();
  const selectedGenres = Array.from(
    document.querySelectorAll(".genre-checkbox:checked"),
  ).map((cb) => cb.value);

  const result = movies.filter((m) => {
    const matchName = m.title.toLowerCase().includes(keyword);
    const matchGenre =
      selectedGenres.length === 0 ||
      selectedGenres.some((g) => m.genres.includes(g));
    return matchName && matchGenre;
  });
  renderMovies(result);
}

// 7. Debounce (Tối ưu hiệu năng tìm kiếm)
function debounce(func, delay = 400) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), delay);
  };
}

searchInput.addEventListener("input", debounce(handleFilter));
genreContainer.addEventListener("change", handleFilter);

// 8. Modal Chi Tiết
function openModal(id) {
  const movie = movies.find((m) => m.id === id);
  modalBody.innerHTML = `
        <div style="display:flex; gap:20px; flex-wrap:wrap;">
            <img src="${movie.poster}" style="width:250px; border-radius:10px;">
            <div style="flex:1; min-width:300px;">
                <h2>${movie.title} (${movie.year})</h2>
                <p><strong>Đạo diễn:</strong> ${movie.director}</p>
                <p><strong>Diễn viên:</strong> ${movie.actors}</p>
                <p><strong>Thể loại:</strong> ${movie.genres.join(", ")}</p>
                <hr>
                <p>${movie.desc}</p>
            </div>
        </div>
    `;
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

closeBtn.onclick = () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
};

window.onclick = (e) => {
  if (e.target == modal) closeBtn.onclick();
};

// Chạy lần đầu
renderMovies(movies);
