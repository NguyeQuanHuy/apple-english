import { SKILL_COUNTS } from "@/lib/counts";
import { Home } from "./home";

export default function Page() {
  return <Home n={SKILL_COUNTS} />;
}
