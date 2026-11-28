import assert from "node:assert/strict";
import test from "node:test";
import { ResilienceSimulation } from "../.build/lib/resilienceSimulation.js";

test("a disturbance reaches nearby cells before the field returns to equilibrium", () => {
  const field = new ResilienceSimulation();
  const center = [0.55, 0.55];
  const outsideImpulse = [0.65, 0.55];

  field.disturb(...center, 0.75, 9);
  field.step();
  assert.ok(field.sample(...center) > 0.5);
  assert.equal(field.sample(...outsideImpulse), 0);

  let strongestRipple = 0;
  for (let frame = 0; frame < 120; frame++) {
    field.step();
    strongestRipple = Math.max(strongestRipple, Math.abs(field.sample(...outsideImpulse)));
  }
  assert.ok(strongestRipple > 0.1);
  assert.equal(field.sample(0, 0.55), 0);

  for (let frame = 0; frame < 900; frame++) field.step();
  assert.ok(Math.abs(field.sample(...center)) < 0.005);
  assert.ok(Math.abs(field.sample(...outsideImpulse)) < 0.005);
});
