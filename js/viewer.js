import { db } from "./firebase.js";
import { ref, onValue } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

// Initialize map
const map = L.map("map").setView([20.5937, 78.9629], 5); // India default

// OpenStreetMap tiles (FREE)
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
}).addTo(map);

// Marker (will move)
let marker = null;

// Firebase location reference
const locationRef = ref(db, "locations/user_b");

// Listen for live updates
onValue(locationRef, (snapshot) => {
  const data = snapshot.val();
  if (!data) return;

  const { lat, lng } = data;

  if (!marker) {
    marker = L.marker([lat, lng]).addTo(map);
  } else {
    marker.setLatLng([lat, lng]);
  }

  map.setView([lat, lng], 16);
});
