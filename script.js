setInterval(() => {
  const messages = [
    "3 days",
    "48 hours",
    "24 hours",
    "12 hours",
    "SOLD OUT SOON!",
  ];
  const timer = document.getElementById("timer");
  if (timer)
    timer.innerText = messages[Math.floor(Math.random() * messages.length)];
}, 8000);

document
  .getElementById("reserveForm")
  ?.addEventListener("submit", function (e) {
    e.preventDefault();
    alert(
      "🔥 FLAIR 2.0 RESERVED! Check your phone – we’ll call you in <10 mins for delivery details. Karibu sana!"
    );
  });
