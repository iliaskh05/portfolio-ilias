import { track as vercelTrack } from "@vercel/analytics";

type EventName = "cv_click" | "contact_submit" | "ask_ilias_open" | "mode_switch" | "command_palette_open";

export function track(name: EventName, data?: Record<string, string | number | boolean>) {
  try {
    vercelTrack(name, data);
  } catch {
    // analytics must never break the UI
  }
}
