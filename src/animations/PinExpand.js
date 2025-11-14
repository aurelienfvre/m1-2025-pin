import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default class PinExpand {
  constructor() {
    this.section = null;
    this.scrollTriggers = [];
    this.dimensions = {};
    this.init();
  }

  init() {
    gsap.registerPlugin(ScrollTrigger);
    this.setupElements();
    this.setupDimensions();
    this.setupInitialStates();
    this.createPinAnimation();
    this.setupResizeHandler();
  }

  setupElements() {
    this.section = document.querySelector(".pin-section");
    if (!this.section) return;

    this.image = document.querySelector(".image-expanding");
    this.horizontalContainer = document.querySelector(".horizontal-container");
    this.textStateOf = document.querySelector(".text-state-of");
    this.textArtificial = document.querySelector(".text-artificial");
    this.textIntelligence = document.querySelector(".text-intelligence");
    this.text2025 = document.querySelector(".text-2025");
    this.textSignature = document.querySelector(".text-signature");
  }

  setupDimensions() {
    const containerWidth = this.horizontalContainer ? this.horizontalContainer.scrollWidth : 0;

    this.dimensions = {
      windowWidth: window.innerWidth,
      windowHeight: window.innerHeight,
      image: {
        initial: {
          width: window.innerWidth * 0.35,
          height: window.innerHeight * 0.3,
          left: window.innerWidth * 0.05
        },
        phase1: {
          width: window.innerWidth * 0.9,
        },
        phase2: {
          height: window.innerHeight * 0.9
        }
      },
      text: {
        stateOf: {
          initial: window.innerWidth * 0.5,
          final: -window.innerWidth * 0.3
        },
        artificial: {
          initial: window.innerWidth * 0.55,
          final: window.innerWidth * 1.05
        },
        intelligence: {
          initial: window.innerWidth * 0.5,
          final: window.innerWidth * 1.05
        },
        signature: {
          initial: window.innerWidth * 0.05,
          final: -window.innerWidth * 0.3
        }
      },
      horizontal: {
        containerWidth: containerWidth,
        scrollDistance: containerWidth - window.innerWidth
      }
    };
  }

  setupInitialStates() {
    if (!this.image) return;

    gsap.set(this.image, {
      width: this.dimensions.image.initial.width,
      height: this.dimensions.image.initial.height,
      left: this.dimensions.image.initial.left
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

  createPinAnimation() {
    if (!this.section) return;

    const dim = this.dimensions;

    const trigger = ScrollTrigger.create({
      trigger: this.section,
      start: "top top",
      end: `+=${dim.windowHeight * 5}`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;

        if (progress <= 0.5) {
          const phase1Progress = progress / 0.5;
          const imageWidth = dim.image.initial.width + (phase1Progress * (dim.image.phase1.width - dim.image.initial.width));

          gsap.set(this.image, {
            width: imageWidth,
            height: dim.image.initial.height,
          });

          const stateOfLeft = dim.text.stateOf.initial - phase1Progress * (dim.text.stateOf.initial - dim.text.stateOf.final);
          gsap.set(this.textStateOf, {
            left: stateOfLeft,
          });

          const text2025Left = dim.text.stateOf.initial - phase1Progress * (dim.text.stateOf.initial - dim.text.stateOf.final);
          gsap.set(this.text2025, {
            left: text2025Left,
          });

          const intelligenceLeft = dim.text.intelligence.initial + phase1Progress * (dim.text.intelligence.final - dim.text.intelligence.initial);
          gsap.set(this.textIntelligence, {
            left: intelligenceLeft,
          });

          const artificialDelay = 0.1;
          const artificialProgress = Math.max(0, (phase1Progress - artificialDelay) / (1 - artificialDelay));
          const artificialLeft = dim.text.artificial.initial + artificialProgress * (dim.text.artificial.final - dim.text.artificial.initial);
          gsap.set(this.textArtificial, {
            left: artificialLeft,
          });

          const signatureRight = dim.text.signature.initial - phase1Progress * (dim.text.signature.initial - dim.text.signature.final);
          gsap.set(this.textSignature, {
            right: signatureRight,
          });

          gsap.set(this.horizontalContainer, {
            x: 0
          });
        }

        if (progress > 0.5 && progress <= 0.7) {
          const phase2Progress = (progress - 0.5) / 0.2;
          const imageHeight = dim.image.initial.height + (phase2Progress * (dim.image.phase2.height - dim.image.initial.height));

          gsap.set(this.image, {
            width: dim.image.phase1.width,
            height: imageHeight,
          });

          gsap.set(this.textStateOf, {
            left: dim.text.stateOf.final,
          });

          gsap.set(this.text2025, {
            left: dim.text.stateOf.final,
          });

          gsap.set(this.textIntelligence, {
            left: dim.text.intelligence.final,
          });

          gsap.set(this.textArtificial, {
            left: dim.text.artificial.final,
          });

          gsap.set(this.textSignature, {
            right: dim.text.signature.final,
          });

          gsap.set(this.horizontalContainer, {
            x: 0
          });
        }

        if (progress > 0.7) {
          const phase3Progress = (progress - 0.7) / 0.3;
          const xPosition = -phase3Progress * dim.horizontal.scrollDistance;

          gsap.set(this.image, {
            width: dim.image.phase1.width,
            height: dim.image.phase2.height,
          });

          gsap.set(this.horizontalContainer, {
            x: xPosition
          });
        }
      },
    });

    this.scrollTriggers.push(trigger);
  }

  destroy() {
    this.scrollTriggers.forEach((trigger) => trigger.kill());
    this.scrollTriggers = [];
  }
}
