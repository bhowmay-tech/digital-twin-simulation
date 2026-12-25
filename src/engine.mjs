export function simulateTwin({ steps = 20, loadPct = 65, fault = 'none' } = {}) {
  let temp = 42, vibration = 1.4, wear = 12;
  const frames = [];
  for (let t = 0; t < steps; t++) {
    const load = fault === 'load_spike' && t >= 6 ? Math.min(100, loadPct + 32) : loadPct;
    const heatGain = load * 0.085 + (fault === 'overheat' && t >= 5 ? 3.8 : 0);
    const cooling = (temp - 26) * 0.14;
    temp += heatGain - cooling;
    vibration = 0.8 + (load / 100) * 1.6 + (fault === 'bearing_wear' && t >= 5 ? 0.25 * (t - 4) : Math.sin(t * 0.7) * 0.12);
    wear = Math.min(100, wear + 0.25 + (temp > 75 ? 1.4 : 0) + (vibration > 3.2 ? 1.6 : 0));
    const powerKw = Number((load * 0.48 + (temp - 40) * 0.08).toFixed(2));
    const health = Number(Math.max(0, 100 - wear - Math.max(0, temp - 70) * 0.6).toFixed(1));
    const rulHours = Math.max(0, Math.round((health / Math.max(0.4, 0.35 + (temp > 75 ? 1.5 : 0) + (vibration > 3.2 ? 1.5 : 0))) * 4));
    frames.push({ step: t + 1, tempC: Number(temp.toFixed(1)), vibration: Number(vibration.toFixed(2)), powerKw, health, rulHours, alert: temp > 82 || vibration > 3.6 ? 'CRITICAL' : temp > 68 || vibration > 2.6 ? 'WARNING' : 'NOMINAL' });
  }
  const latest = frames[frames.length - 1];
  return { fault, steps, latest, frames };
}