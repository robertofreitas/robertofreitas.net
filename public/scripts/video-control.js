(() => {
  const INITIAL_VOLUME = 25;
  const VISIBILITY = 0.7;
  const FADE_TIME = 1500;

  let soundEnabled = false;
  let active = null;
  let preferredVolume = INITIAL_VOLUME;

  const videos = [];

  function updateButtons() {
    videos.forEach(v => {
      if (!v.button) return;
      v.button.hidden = soundEnabled;
      v.button.textContent =
      document.documentElement.lang==="fr"?"Activer le son":document.documentElement.lang==="es"?"Activar el sonido":document.documentElement.lang === "en"
        ? "Enable sound"
        : "Ative o som";

      v.button.setAttribute(
        "aria-pressed", String(soundEnabled)
      );
    });
  }

  function cancelFade(v) {
    cancelAnimationFrame(v.animation);
  }

  function fade(v, target, done) {
    cancelFade(v);

    const initial = v.volume;
    const start = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - start) / FADE_TIME);

      v.volume = initial + (target - initial) * t;
      v.player.setVolume(Math.round(v.volume));

      if (t < 1) {
        v.animation = requestAnimationFrame(frame);
      } else {
        done?.();
      }
    }

    v.animation = requestAnimationFrame(frame);
  }

  function stop(v) {
    if (!v.ready) return;

    cancelFade(v);

    if (v.button && soundEnabled && v.volume > 0) {
      fade(v, 0, () => {
        v.player.pause();
        v.player.mute();
      });
    } else {
      v.player.mute();
      v.player.pause();
    }
  }

  function start(v) {
    if (!v.ready || v.ended) return;

    cancelFade(v);
    v.player.mute();
    v.player.play();

    if (v.button && soundEnabled) {
      v.volume = 0;
      v.player.setVolume(0);
      v.player.unmute();
      fade(v, preferredVolume);
    }
  }

  function updateActive() {
    const next = document.hidden
      ? null
      : videos
          .filter(v => v.ready && v.ratio >= VISIBILITY)
          .sort((a, b) => b.ratio - a.ratio)[0] || null;

    if (active === next) return;

    if (active) stop(active);

    active = next;

    if (active) start(active);
  }

  function init() {
    if (!window.playerjs) return;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const v = videos.find(v => v.element === entry.target);

        if (v) v.ratio = entry.intersectionRatio;
      });

      updateActive();
    }, {
      threshold: [0, 0.3, 0.7, 0.9, 1]
    });

    document.querySelectorAll(".video-player").forEach(element => {
      const iframe = element.querySelector("iframe");
      const button = element.querySelector(".sound-toggle");

      if (!iframe) return;

      const v = {
        element,
        button,
        player: new playerjs.Player(iframe),
        ready: false,
        ended: false,
        ratio: 0,
        volume: 0,
        animation: 0
      };

      videos.push(v);
      observer.observe(element);

      v.player.on("ready", () => {
        v.ready = true;
        v.player.mute();
        v.player.setVolume(INITIAL_VOLUME);
        updateActive();
      });

      v.player.on("ended", () => {
        v.ended = true;
      });

      button?.addEventListener("click", () => {
        if (!v.ready) return;

        soundEnabled = !soundEnabled;
        updateButtons();

        if (soundEnabled) {
          if (active && active !== v) {
            cancelFade(active);
            active.player.mute();
            active.player.pause();
          }

          active = v;
          v.ended = false;
          v.volume = 0;
          v.player.setVolume(0);
          v.player.unmute();
          v.player.play();
          fade(v, preferredVolume);
        } else {
          videos.forEach(item => {
            if (!item.ready) return;

            cancelFade(item);
            item.player.mute();
          });
        }
      });
    });

    document.addEventListener(
      "visibilitychange", updateActive
    );

    updateButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
