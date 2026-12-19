// Effect viewer: plays the chosen clip, then moves on to the next one.
// Without JavaScript the page still shows one clip with the browser's own controls.
(function () {
  var player = document.getElementById("player");
  var current = document.getElementById("current");
  var toggle = document.getElementById("toggle");
  var list = document.getElementById("effects");
  var buttons = Array.prototype.slice.call(list.querySelectorAll("button"));
  var index = buttons.length - 1;

  function play() {
    var p = player.play();
    if (p) p.catch(function () {}); // autoplay refused or clip replaced: the button still works
  }

  function mark(i) {
    index = i;
    buttons.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); });
    current.textContent = buttons[i].textContent;
    document.documentElement.style.setProperty("--fx", buttons[i].dataset.c);
  }

  function show(i) {
    mark(i);
    player.poster = "img/" + buttons[i].dataset.n + ".jpg";
    player.src = "clips/" + buttons[i].dataset.n + ".mp4";
    play();
  }

  buttons.forEach(function (b, i) {
    b.style.setProperty("--c", b.dataset.c);
    b.addEventListener("click", function () {
      // On small screens the list sits below the video, so bring the video back into view.
      if (player.getBoundingClientRect().top < 0) player.scrollIntoView({ block: "start" });
      show(i);
    });
  });

  toggle.addEventListener("click", function () { if (player.paused) play(); else player.pause(); });
  player.addEventListener("play", function () { toggle.textContent = "Pause"; });
  player.addEventListener("pause", function () { toggle.textContent = "Play"; });
  player.addEventListener("ended", function () { show((index + 1) % buttons.length); });

  player.controls = false;
  toggle.hidden = false;
  toggle.textContent = "Play";
  list.hidden = false;
  mark(index);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) play();
})();
