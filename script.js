function driverLogin() {
  const id = document.getElementById("driverId").value;
  const pass = document.getElementById("driverPass").value;

  if (id === "driver1" && pass === "1234") {
    document.getElementById("status").innerText =
      "✅ Login successful. You can share location.";
  } else {
    document.getElementById("status").innerText =
      "❌ Invalid driver credentials";
  }
}

function shareLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(position => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    fetch("/send-location", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lat, lon })
    })
    .then(res => res.json())
    .then(() => {
      document.getElementById("status").innerText =
        "📍 Location sent to hospital";

      // SHOW NEARBY HOSPITALS
      window.open(
        `https://www.google.com/maps/search/hospitals/@${lat},${lon},14z`,
        "_blank"
      );
    });
  });
}

function hospitalLogin() {
  const id = document.getElementById("hospitalId").value;
  const pass = document.getElementById("hospitalPass").value;

  if (id === "hospital1" && pass === "admin") {
    document.getElementById("hospitalStatus").innerText =
      "✅ Hospital logged in. Waiting for ambulance alerts.";
  } else {
    document.getElementById("hospitalStatus").innerText =
      "❌ Invalid hospital credentials";
  }
}