import "./style.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LenisScroll from "./animations/LenisScroll.js";
import PinExpand from "./animations/PinExpand.js";

gsap.registerPlugin(ScrollTrigger);

class StateOfAIApp {
  constructor() {
    this.init();
  }

  init() {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => this.setup());
    } else {
      this.setup();
    }
  }

  setup() {
    new LenisScroll();
    new PinExpand();
    window.addEventListener("resize", () => {
      ScrollTrigger.refresh();
    });
  }
}

new StateOfAIApp();
