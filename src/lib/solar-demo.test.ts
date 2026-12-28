import assert from "node:assert/strict";
import { test } from "node:test";
import { buildDemoScript, demoSlots } from "./solar-demo.ts";

test("horários da demonstração pulam fim de semana e feriado", () => {
  assert.deepEqual(demoSlots(new Date(2026, 11, 30)), ["segunda, 04/01 às 10h", "terça, 05/01 às 14h"]);
});

test("roteiro usa o nome da empresa e termina com a visita marcada", () => {
  const script = buildDemoScript("Solar Norte", ["a", "b"]);
  assert.match(script[1].text, /Solar Norte/);
  assert.equal(script.findLast((step) => step.stage)?.stage, "visita");
});
