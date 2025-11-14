import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default class HorizontalScroll {
  constructor() {
    this.section = null;
    this.scrollTrigger = null;
    this.dimensions = {};
    this.init();
  }

  init() {
    gsap.registerPlugin(ScrollTrigger);
    this.setupElements();
    this.setupDimensions();
    this.setupInitialStates();
    this.createIntersectionObserver();
    this.createScrollAnimation();
    this.setupResizeHandler();
  }

  setupElements() {
    this.section = document.querySelector(".horizontal-section");
    if (!this.section) return;

    this.container = this.section.querySelector(".horizontal-container");
    this.items = gsap.utils.toArray(".horizontal-item");
  }

  setupDimensions() {
    if (!this.container) return;

    this.dimensions = {
      windowWidth: window.innerWidth,
      windowHeight: window.innerHeight,
      containerWidth: this.container.scrollWidth,
      scrollDistance: 0
    };

    this.dimensions.scrollDistance = this.dimensions.containerWidth - this.dimensions.windowWidth;
  }

  setupInitialStates() {
    if (!this.container) return;

    gsap.set(this.container, {
      x: 0
    });
  }

  createIntersectionObserver() {
    if (!this.section) return;

    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.section.classList.add("is-visible");
        }
      });
    }, options);

    this.observer.observe(this.section);
  }

  createScrollAnimation() {
    if (!this.section || !this.container) return;

    this.scrollTrigger = ScrollTrigger.create({
      trigger: this.section,
      start: "top top",
      end: () => `+=${this.dimensions.scrollDistance}`,
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        const xPosition = -progress * this.dimensions.scrollDistance;

        gsap.to(this.container, {
          x: xPosition,
          duration: 0.1,
          ease: "none"
        });
      }
    });
  }

  setupResizeHandler() {
    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.setupDimensions();
        ScrollTrigger.refresh();
      }, 250);
    });
  }

  destroy() {
    if (this.scrollTrigger) {
      this.scrollTrigger.kill();
    }
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
