document.getElementById("startBtn").addEventListener("click", function() {
  let progress = 0;
  const bar = document.getElementById("progressBar");

  const interval = setInterval(() => {
    if (progress >= 100) {
      clearInterval(interval);
    } else {
      progress++;
      bar.style.width = progress + "%";
    }
  }, 50); // vitesse : 50ms par incrément
});
