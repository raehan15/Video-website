document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById("scroll-video");
  const videoContainer = document.querySelector(".video-container");
  const scrollSpacer = document.querySelector(".scroll-spacer");

  // Create progress indicator
  const progressIndicator = document.createElement("div");
  progressIndicator.className = "video-progress";
  progressIndicator.textContent = "Video: 0%";
  document.body.appendChild(progressIndicator);

  let isVideoLoaded = false;
  let videoDuration = 0;

  // Wait for video metadata to load
  video.addEventListener("loadedmetadata", function () {
    videoDuration = video.duration;
    isVideoLoaded = true;

    // Pause the video initially
    video.pause();

    // Set initial time to 0
    video.currentTime = 0;

    console.log("Video loaded. Duration:", videoDuration);
  });

  // Handle video loading errors
  video.addEventListener("error", function (e) {
    console.error("Video loading error:", e);
    // Hide the video container if video fails to load
    videoContainer.style.display = "none";
  });

  // Main scroll handler
  function handleScroll() {
    if (!isVideoLoaded) return;

    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = scrollSpacer.offsetHeight;
    const windowHeight = window.innerHeight;

    // Calculate scroll progress (0 to 1)
    const scrollProgress = Math.min(
      scrollTop / (scrollHeight - windowHeight),
      1
    );

    // Calculate video time based on scroll progress
    const videoTime = scrollProgress * videoDuration;

    // Update video current time
    video.currentTime = videoTime;

    // Update progress indicator
    const progressPercent = Math.round(scrollProgress * 100);
    progressIndicator.textContent = `Video: ${progressPercent}%`;
    progressIndicator.classList.toggle(
      "show",
      scrollProgress > 0 && scrollProgress < 1
    );

    // Optional: Hide video container when scroll is complete
    if (scrollProgress >= 1) {
      videoContainer.style.opacity = "0.3";
    } else {
      videoContainer.style.opacity = "1";
    }
  }

  // Throttle scroll events for better performance
  let ticking = false;

  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(function () {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  }

  // Add scroll event listener
  window.addEventListener("scroll", requestTick, { passive: true });

  // Handle resize events
  window.addEventListener("resize", function () {
    if (isVideoLoaded) {
      requestTick();
    }
  });

  // Preload video when page loads
  video.addEventListener("canplaythrough", function () {
    console.log("Video can play through");
  });

  // Handle video seeking
  video.addEventListener("seeking", function () {
    // Optional: Add seeking indicator
  });

  video.addEventListener("seeked", function () {
    // Optional: Remove seeking indicator
  });

  // Initialize on load
  if (video.readyState >= 1) {
    videoDuration = video.duration;
    isVideoLoaded = true;
    video.pause();
    video.currentTime = 0;
  }

  // Smooth scroll to sections (optional feature)
  function smoothScrollTo(target) {
    const targetElement = document.querySelector(target);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
      });
    }
  }

  // Optional: Add keyboard controls
  document.addEventListener("keydown", function (e) {
    if (!isVideoLoaded) return;

    const scrollAmount = 100;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        window.scrollBy(0, scrollAmount);
        break;
      case "ArrowUp":
        e.preventDefault();
        window.scrollBy(0, -scrollAmount);
        break;
      case "Home":
        e.preventDefault();
        window.scrollTo(0, 0);
        break;
      case "End":
        e.preventDefault();
        window.scrollTo(0, document.body.scrollHeight);
        break;
    }
  });

  // Performance monitoring (optional)
  let frameCount = 0;
  let lastTime = performance.now();

  function monitorPerformance() {
    frameCount++;
    const currentTime = performance.now();

    if (currentTime - lastTime >= 1000) {
      console.log(`FPS: ${frameCount}`);
      frameCount = 0;
      lastTime = currentTime;
    }

    requestAnimationFrame(monitorPerformance);
  }

  // Uncomment to enable performance monitoring
  // monitorPerformance();
});
