
import { BrainCircuit, Sparkles } from "lucide-react";

export const LogoIcon = () => (
    <div className="relative h-8 w-8">
      <BrainCircuit
        className="absolute inset-0 h-full w-full text-primary"
        strokeWidth={1.5}
      />
      <Sparkles
        className="absolute -right-1 -top-1 h-5 w-5 text-accent"
        strokeWidth={2}
      />
    </div>
);
