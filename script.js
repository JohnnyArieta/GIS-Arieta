const map = L.map("map").setView([8.53,124.45],10);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);

const url = "https://qflhegcuqrvxwjdcgwbd.supabase.co";
const key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFmbGhlZ2N1cXJ2eHdqZGNnd2JkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE5NjgxMzAsImV4cCI6MjA4NzU0NDEzMH0.23HcCLTtA5KRqpNRCSP-J0DdZtLEbjPKI874BdG8MXg";
const db  = supabase.createClient(url,key);

(async () => {
  const { data, error } = await db.from("Locations").select("*");
  if (error || !data) return console.error(error || "No data");

  data.forEach(r => {
    if (!r.lat || !r.long) return;
    L.marker([r.lat,r.long]).addTo(map).bindPopup(`
      <h3>${r.name}</h3>
      <p>${r.description}</p>
      <p><b>Latitude:</b> ${r.lat}</p>
      <p><b>Longitude:</b> ${r.long}</p>
      <p><b>Created:</b> ${r.created_at}</p>
    `);
  });
})();