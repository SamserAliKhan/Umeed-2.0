import { Check } from "lucide-react";

const steps = [
  { label: "Phone Number" },
  { label: "OTP Verification" },
  { label: "Face Verification" },
];

export default function StepIndicator({ currentStep }) {
  return (
    <div className="step-indicator-bar">
      {steps.map((step, i) => {
        const num = i + 1;
        const done = num < currentStep;
        const active = num === currentStep;
        return (
          <div className="step-indicator-item" key={i}>
            <div className={`step-circle ${done ? "step-done" : active ? "step-active" : "step-pending"}`}>
              {done ? <Check size={13} strokeWidth={3} /> : num}
            </div>
            <span className={`step-text ${active ? "step-text-active" : done ? "step-text-done" : "step-text-pending"}`}>
              {step.label}
            </span>
            {i < steps.length - 1 && (
              <div className={`step-connector ${done ? "connector-done" : "connector-pending"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}