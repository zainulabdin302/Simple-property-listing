const API = "http://localhost:5000/properties";

async function loadProperties() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(p => {
    const li = document.createElement("li");
    li.innerText = `${p.title} - ${p.price} - ${p.location}`;
    list.appendChild(li);
  });
}

async function addProperty() {
  const title = document.getElementById("title").value;
  const price = document.getElementById("price").value;
  const location = document.getElementById("location").value;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, price, location })
  });

  loadProperties();
}

loadProperties();