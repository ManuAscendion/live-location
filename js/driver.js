import { db } from "./firebase.js";
import { ref, set } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

const statusDiv = document.getElementById("status");

// Unique ID for this driver
const USER_ID = "user_b";

if (!navigator.geolocation) {
  statusDiv.innerText = "Geolocation not supported ❌";
  statusDiv.style.color = "red";
} else {
  navigator.geolocation.watchPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      // Push location to Firebase
      set(ref(db, "locations/" + USER_ID), {
        lat: lat,
        lng: lng,
        timestamp: Date.now()
      });

      statusDiv.innerText =
        "Location sent ✔️\n" +
        "Latitude: " + lat.toFixed(5) + "\n" +
        "Longitude: " + lng.toFixed(5);
    },
    (error) => {
      statusDiv.innerText = "Location permission denied ❌";
      statusDiv.style.color = "red";
      console.error(error);
    },
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 5000
    }
  );
}
