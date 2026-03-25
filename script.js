const form = document.getElementById("movieForm");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("description");
const list = document.getElementById("movieList");
const clearBtn = document.getElementById("clearBtn");
const count = document.getElementById("count");

function getMovies() {
  const data = localStorage.getItem("movieWishlist");
  if (data) {
    return JSON.parse(data);
  }
  return [];
}

function saveMovies(arr) {
  localStorage.setItem("movieWishlist", JSON.stringify(arr));
}

function renderMovies() {
  const movies = getMovies();
  list.innerHTML = "";
  count.textContent = movies.length;

  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i];

    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("div");
    title.className = "card-title";
    title.textContent = "🎥 " + movie.title;

    const desc = document.createElement("div");
    desc.textContent = movie.description;

    const date = document.createElement("div");
    date.className = "card-date";
    date.textContent = new Date(movie.time).toLocaleString();

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(date);

    list.appendChild(card);
  }
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (title === "") {
    alert("Bạn chưa nhập tiêu đề phim");
    return;
  }

  const movies = getMovies();

  const movie = {
    id: Date.now(),
    title: title,
    description: desc,
    time: Date.now()
  };

  movies.push(movie);
  saveMovies(movies);

  alert("Đã lưu phim thành công!");

  titleInput.value = "";
  descInput.value = "";

  renderMovies();
});

clearBtn.addEventListener("click", function() {
  if (confirm("Bạn có chắc muốn xóa hết không?")) {
    localStorage.removeItem("movieWishlist");
    renderMovies();
  }
});

renderMovies();