// --- Dynamic Server Status ---
const serverStatus = document.getElementById("server-status");
const uptime = document.getElementById("uptime");

function updateServerStatus() {
  const online = true; // Replace with real server check if you want
  if (online) {
    serverStatus.textContent = "Online ✅";
    serverStatus.style.color = "#10B981"; // green
    uptime.textContent = "99.98%";
  } else {
    serverStatus.textContent = "Offline ❌";
    serverStatus.style.color = "#EF4444"; // red
    uptime.textContent = "0%";
  }
}

// Run once on load
if (serverStatus && uptime) updateServerStatus();

// Optional: update every 30 seconds if using real backend
// setInterval(updateServerStatus, 30000);
