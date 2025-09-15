import toast from "react-hot-toast";

// Emergency stop function
export const emergencyStop = (actions) => {
  actions.stopSpraying?.(); // optional chaining so no crash if undefined
  toast.error("🚨 Emergency Stop activated! All spraying halted.");
};

// Reset function
export const systemReset = (actions) => {
  actions.resetSystem?.();
  toast.success("✅ System has been reset successfully.");
};

// Manual refill function
export const manualRefill = (actions) => {
  actions.refillTank?.();
  toast.success("🧴 Tank manually refilled.");
};
