import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default class PinExpand {
  constructor() {
    this.section = null;
    this.scrollTriggers = [];
    this.init();
  }

  init() {
    gsap.registerPlugin(ScrollTrigger);
    this.setupElements();
    this.createPinAnimation();
  }

  setupElements() {
    this.section = document.querySelector(".pin-section");
    if (!this.section) return;

    this.image = document.querySelector(".image-expanding");
    this.textStateOf = document.querySelector(".text-state-of");
    this.textArtificial = document.querySelector(".text-artificial");
    this.textIntelligence = document.querySelector(".text-intelligence");
    this.text2025 = document.querySelector(".text-2025");
    this.textSignature = document.querySelector(".text-signature");
  }

  createPinAnimation() {
    if (!this.section) return;

    const trigger = ScrollTrigger.create({
      trigger: this.section,
      start: "top top",
      end: "+=300vh",
      pin: true,
      pinSpacing: true,
      scrub: false,
      onUpdate: (self) => {
        const progress = self.progress;

        if (progress <= 0.7) {
          const phase1Progress = progress / 0.7;
          const imageWidth = 35 + (phase1Progress * 50);

          gsap.set(this.image, {
            width: imageWidth + "vw",
            height: "30vh",
          });

          const stateOfLeft = 50 - phase1Progress * 80;
          gsap.set(this.textStateOf, {
            left: stateOfLeft + "vw",
          });

          const text2025Left = 50 - phase1Progress * 80;
          gsap.set(this.text2025, {
            left: text2025Left + "vw",
          });

          const intelligenceLeft = 50 + phase1Progress * 55;
          gsap.set(this.textIntelligence, {
            left: intelligenceLeft + "vw",
          });

          const artificialDelay = 0.1;
          const artificialProgress = Math.max(0, (phase1Progress - artificialDelay) / (1 - artificialDelay));
          const artificialLeft = 55 + artificialProgress * 50;
          gsap.set(this.textArtificial, {
            left: artificialLeft + "vw",
          });

          const signatureRight = 5 - phase1Progress * 35;
          gsap.set(this.textSignature, {
            right: signatureRight + "vw",
          });
        }

        if (progress > 0.7) {
          const phase2Progress = (progress - 0.7) / 0.3;
          const imageWidth = 90;
          const imageHeight = 30 + (phase2Progress * 60);

          gsap.set(this.image, {
            width: imageWidth + "vw",
            height: imageHeight + "vh",
          });

          gsap.set(this.textStateOf, {
            left: "-30vw",
          });

          gsap.set(this.text2025, {
            left: "-30vw",
          });

          gsap.set(this.textIntelligence, {
            left: "105vw",
          });

          gsap.set(this.textArtificial, {
            left: "105vw",
          });

          gsap.set(this.textSignature, {
            right: "-30vw",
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
