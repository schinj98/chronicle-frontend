export const STORAGE_API = "http://localhost:8085";
export const REPLAY_API = "http://localhost:8086";

export async function getAllEvents() {
  const res = await fetch(`${STORAGE_API}/events`, { cache: "no-store" });
  return res.json();
}

export async function getEventById(id) {
  const res = await fetch(`${STORAGE_API}/events/${id}`, { cache: "no-store" });
  return res.json();
}

export async function replayEvent(id) {
  const res = await fetch(`${REPLAY_API}/replay/${id}`, { cache: "no-store" });
  return res.json();
}
