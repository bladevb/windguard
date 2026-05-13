export const DEMO_MODE_LOCK_CODE = "DEMO_MODE_LOCKED";

export const getWindguardMode = (): string | null => {
  const mode = (process.env.WINDGUARD_MODE ?? "").trim().toLowerCase();
  return mode.length > 0 ? mode : null;
};

export const isDemoMode = (): boolean => getWindguardMode() === "demo";

export const createDemoLockResponse = (functionName: string) => ({
  locked: true,
  message: `${functionName} locked in demonstration`,
  code: DEMO_MODE_LOCK_CODE,
});
