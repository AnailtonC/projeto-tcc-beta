import { describe, expect, it } from "vitest";
import { QUESTIONS, maxPointsByArea, scoreAnswers, isComplete } from "./career-test";

describe("Teste de orientação profissional", () => {
  it("tem pelo menos 15 perguntas", () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(15);
  });

  it("percentual = pontos obtidos / pontuação máxima da área × 100", () => {
    const max = maxPointsByArea();
    // Responder 'a' em todas: soma os pesos de desenvolvimento-web nas opções 'a'
    const answers = Object.fromEntries(QUESTIONS.map((q) => [q.id, "a"]));
    const expectedPoints = QUESTIONS.reduce(
      (s, q) => s + (q.options.find((o) => o.id === "a")!.weights["desenvolvimento-web"] ?? 0),
      0,
    );
    const web = scoreAnswers(answers).find((s) => s.area === "desenvolvimento-web")!;
    expect(web.points).toBe(expectedPoints);
    expect(web.max).toBe(max["desenvolvimento-web"]);
    expect(web.percent).toBe(Math.round((expectedPoints / max["desenvolvimento-web"]) * 100));
  });

  it("escolher sempre a melhor opção de uma área resulta em 100% nela", () => {
    const area = "seguranca" as const;
    const answers = Object.fromEntries(
      QUESTIONS.map((q) => {
        const best = [...q.options].sort((x, y) => (y.weights[area] ?? 0) - (x.weights[area] ?? 0))[0];
        return [q.id, best.id];
      }),
    );
    const seg = scoreAnswers(answers).find((s) => s.area === area)!;
    expect(seg.percent).toBe(100);
  });

  it("cada resposta contribui para ao menos uma área", () => {
    for (const q of QUESTIONS) for (const o of q.options) expect(Object.keys(o.weights).length).toBeGreaterThan(0);
  });

  it("só considera completo quando todas as perguntas foram respondidas", () => {
    expect(isComplete({ q1: "a" })).toBe(false);
    expect(isComplete(Object.fromEntries(QUESTIONS.map((q) => [q.id, "b"])))).toBe(true);
  });
});
