import gsap from "gsap";
import { smoother } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  if (smoother) smoother.paused(false);
  document.getElementsByTagName("main")[0].classList.add("main-active");
  gsap.to("body", {
    backgroundColor: "#0a0e17",
    duration: 0.5,
    delay: 1,
  });

  gsap.fromTo(
    [".landing-info h3", ".landing-intro h2", ".landing-intro h1"],
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-h2-info",
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.1,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );
  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  LoopRoles("[class*='landing-role-bg-']");
  LoopRoles("[class*='landing-role-fg-']");
}

function LoopRoles(selector: string) {
  const elements = document.querySelectorAll(selector);
  if (elements.length === 0) return;

  // Set initial state
  gsap.set(elements, { opacity: 0, y: 80 });

  var tl = gsap.timeline({ repeat: -1 });
  const duration = 1.2;
  const stayTime = 2;

  elements.forEach((el) => {
    // Show current element
    tl.to(el, {
      opacity: 1,
      y: 0,
      duration: duration,
      ease: "power3.inOut"
    });
    
    // Stay for some time
    tl.to({}, { duration: stayTime });

    // Move out unless it's the last loop of an infinite cycle (though GSAP handles it)
    tl.to(el, {
      opacity: 0,
      y: -80,
      duration: duration,
      ease: "power3.inOut"
    });
  });
}
