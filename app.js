const CLIENT_ID = '8939254c5140475bbeeea71722ccdeeb';
const REDIRECT_URI = 'http://127.0.0.1:5500/callback/'; // Must be EXACTLY this
const SCOPES = 'user-read-playback-state user-modify-playback-state user-read-currently-playing';

const loginBtn = document.getElementById("loginBtn");
const playerUI = document.getElementById("playerUI");

loginBtn.addEventListener("click", () => {
  // THE ONLY FIX NEEDED: Using ${} to insert the variable
  const authURL = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&response_type=token&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}&show_dialog=true`;
  window.location.href = authURL;
});

window.onload = () => {
  const token = localStorage.getItem("spotify_access_token");

  if (token) {
    loginBtn.style.display = "none";
    playerUI.classList.remove("hide");

    // Fetch the song when the page loads
    getCurrentlyPlaying(token);

    // And check for a new song every 5 seconds
    setInterval(() => getCurrentlyPlaying(token), 5000);
  }
};


function getCurrentlyPlaying(token) {
  fetch("https://api.spotify.com/v1/me/player/currently-playing", {
    headers: {
      Authorization: "Bearer " + token,
    },
  })
    .then(res => {
      // If nothing is playing, Spotify returns a 204 status
      if (res.status === 204 || res.status > 400) {
        return null; // Return null to handle this case
      }
      return res.json();
    })
    .then(data => {
      // Check if data and data.item exist
      if (data && data.item) {
        const songName = data.item.name;
        document.getElementById("song-name").textContent = songName;
      } else {
        // Handle the case where no song is playing
        document.getElementById("song-name").textContent = "No song playing";
      }
    })
    .catch(err => console.error(err));
}
