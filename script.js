function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let role = document.getElementById("role").value;

  if (user === "" || pass === "") {
    alert("Please fill all fields!");
    return;
  }

  localStorage.setItem("role", role);
  window.location.href = "dashboard.html";
}

function showResources() {
  document.getElementById("output").innerHTML = `
    <h2>🧘 Self Help Resources</h2>
    <ul>
      <li>Daily Meditation Exercises</li>
      <li>Stress Management Techniques</li>
      <li>Positive Thinking Tips</li>
      <li>Sleep Improvement Guide</li>
      <li>Motivational Videos</li>
    </ul>
  `;
}

function bookSession() {
  document.getElementById("output").innerHTML = `
    <h2>📅 Book Therapy Session</h2>
    <input type="date">
    <input type="time">
    <br><br>
    <button onclick="confirmBooking()">Confirm Booking</button>
  `;
}

function confirmBooking() {
  alert("✅ Therapy session booked successfully!");
}

function openForum() {
  document.getElementById("output").innerHTML = `
    <h2>💬 Student Support Forum</h2>
    <textarea placeholder="Share your thoughts..." rows="4" style="width:90%;"></textarea>
    <br><br>
    <button onclick="postMessage()">Post</button>
  `;
}

function postMessage() {
  alert("💙 Message posted successfully!");
}