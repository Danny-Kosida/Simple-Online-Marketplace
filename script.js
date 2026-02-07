function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let c of cookies) {
    const [key, value] = c.split("=");
    if (key === name) return value;
  }
  return null;
}

const savedUser = getCookie("username");
if (savedUser) {
  alert(`Welcome back, ${savedUser}!`);
}

const albums = [
  { name: "THE ALBUM", price: "KSh 3,000", img: "Album-covers/Thealbum.jpg" },
  { name: "BORN PINK", price: "KSh 3,500", img: "Album-covers/Bornpink.jpg" },
  { name: "SQUARE UP", price: "KSh 2,800", img: "Album-covers/Squareup.jpg" },
  { name: "KILL THIS LOVE", price: "KSh 3,200", img: "Album-covers/Killthislove.jpg" }
];

const container = document.getElementById("albums");

function displayAlbums(list) {
  container.innerHTML = "";
  list.forEach(album => {
    container.innerHTML += `
      <div class="card">
        <img src="${album.img}">
        <h3>${album.name}</h3>
        <p>${album.price}</p>
        <button>Buy Album</button>
      </div>
    `;
  });
}
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (password.length < 6) {
      message.style.color = "red";
      message.textContent = "Password must be at least 6 characters";
      return;
    }

    // Create cookie (valid for 7 days)
    document.cookie = `username=${name}; max-age=${60*60*24*7}; path=/`;

    message.style.color = "green";
    message.textContent = `Welcome, ${name}! Registration successful.`;

    form.reset();
  });
}

function filterAlbums() {
  const value = document.getElementById("search").value.toLowerCase();
  displayAlbums(albums.filter(a => a.name.toLowerCase().includes(value)));
}

displayAlbums(albums);
