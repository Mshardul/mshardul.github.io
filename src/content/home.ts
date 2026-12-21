import mckinsey from "../assets/logos/mckinsey.svg";
import bhanzu from "../assets/logos/bhanzu.png";
import aifluence from "../assets/logos/aifluence.png";
import ge from "../assets/logos/ge.svg";
import infosys from "../assets/logos/infosys.svg";
import bluewater from "../assets/logos/bluewater.png";

/** Companies shown in the home logo strip, in display order. */
export const workedAt = [
  { name: "McKinsey & Company", logo: mckinsey },
  { name: "Bhanzu", logo: bhanzu },
  { name: "AIfluence", logo: aifluence },
  { name: "GE Digital", logo: ge },
  { name: "Infosys", logo: infosys },
  { name: "Blue Water Trade Winds", logo: bluewater },
];

/** Track-record numbers on the home page. `value` is plain text. */
export const stats = [
  { value: "7+", label: "Years of professional experience" },
  { value: "12", label: "Developers led at once, on a payments team" },
  { value: "4", label: "Payment providers behind one orchestrator" },
  { value: "0 → live", label: "first commit to go-live, as backend lead" },
];
