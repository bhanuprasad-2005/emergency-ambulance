function sendLocation(driverId) {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      fetch("/send-location", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lat, lon, driverId })
      })
      .then(res => res.json())
      .then(data => {
        document.getElementById("status").innerText =
          "✅ Location sent & stored";
      });
    });
  }
}