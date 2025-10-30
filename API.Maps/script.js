
const map = L.map("map").setView([-10.9472, -37.0731], 13); // Local padrão (Aracaju, por exemplo)

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "© OpenStreetMap",
}).addTo(map);


if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(showPosition);
} else {
  alert("Geolocalização não suportada pelo navegador.");
}

async function showPosition(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  map.setView([lat, lon], 14);

  
  const marker = L.marker([lat, lon]).addTo(map);
  marker.bindPopup("📍 Você está aqui!").openPopup();


  const apiKey = "SUA_CHAVE_AQUI";
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&lang=pt_br&units=metric`;

  const res = await fetch(url);
  const data = await res.json();

  marker.bindPopup(
    `📍 Você está aqui!<br>🌡️ ${data.main.temp}°C<br>${data.weather[0].description}`
  );

  
  adicionarMarcadores(lat, lon);
}


function adicionarMarcadores(lat, lon) {
  const locais = [
    { nome: "🏫 Escola Central", coords: [lat + 0.01, lon + 0.01], info: "Escola pública da cidade" },
    { nome: "☕ Café do Sol", coords: [lat - 0.008, lon + 0.007], info: "Cafeteria aconchegante" },
    { nome: "🌳 Parque Verde", coords: [lat + 0.005, lon - 0.009], info: "Área de lazer com natureza" },
  ];

  locais.forEach((local) => {
    const marker = L.marker(local.coords).addTo(map);
    marker.bindPopup(`<b>${local.nome}</b><br>${local.info}`);
  });
}
