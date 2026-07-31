import test from "node:test";
import assert from "node:assert/strict";
import { classifyEmergency } from "./aiEmergencyEngine.js";

test("classifyEmergency uses a local fallback for crash-like input when network is disabled", () => {
  const incident = classifyEmergency("car accident on the highway", {
    skipNetwork: true,
  });

  assert.equal(incident.type, "ROAD_ACCIDENT");
  assert.equal(incident.typeTitle, "Road Accident");
  assert.equal(incident.backendStatus, "local-fallback");
  assert.match(incident.userInput, /car accident/i);
});
