import { describe, expect, it } from "vitest";
import {
  formatCurrency,
  formatDuration,
  formatNumber,
} from "./formatters";

describe("formatCurrency", () => {
  it("formata valores em reais", () => {
    expect(formatCurrency(1234.5)).toBe("R$ 1.234,50");
  });
});

describe("formatNumber", () => {
  it("formata números no padrão brasileiro", () => {
    expect(formatNumber(1234.5)).toBe("1.234,5");
  });
});

describe("formatDuration", () => {
  it("converte minutos em horas e minutos", () => {
    expect(formatDuration(125)).toBe("2 h 5 min");
  });

  it("formata durações inferiores a uma hora", () => {
    expect(formatDuration(35)).toBe("35 min");
  });
});