import { CustomerExperience } from "@/components/CustomerExperience";
import { HomeLoginGate } from "@/components/HomeLoginGate";
export default function HomePage() { return <HomeLoginGate><CustomerExperience view="home" /></HomeLoginGate>; }