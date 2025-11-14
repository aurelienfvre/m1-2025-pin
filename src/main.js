import "./style.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LenisScroll from "./animations/LenisScroll.js";
import PinExpand from "./animations/PinExpand.js";
import HorizontalScroll from "./animations/HorizontalScroll.js";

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
    new HorizontalScroll();
  }
}

new StateOfAIApp();
