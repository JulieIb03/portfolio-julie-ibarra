import { describe, expect, it } from "vitest";
import { EDUCATION, EXPERIENCE } from "@/data/profile";
import { ORIGINAL_PERSONAL_LEVELS, ORIGINAL_PROFESSIONAL_LEVELS } from "@/data/original-profile";

describe("original Netlify resume information", () => {
  it("preserves all five original employers in their original order", () => {
    expect(EXPERIENCE.map(entry => entry.organization)).toEqual([
      "Instituto Nacional de Salud", "Oblicua S.A.S", "Bilingual Child Care Training",
      "Naska Digital", "Fundación Surcos",
    ]);
  });

  it("preserves all four original education records", () => {
    expect(EDUCATION.map(entry => entry.institution)).toEqual([
      "Universidad Militar Nueva Granada", "Udemy", "Lottie Files",
      "Naska Digital & Cámara de Comercio de Bogotá",
    ]);
  });

  it("retains the original professional skill levels without invented additions", () => {
    expect(ORIGINAL_PROFESSIONAL_LEVELS).toEqual([93, 87, 85, 75, 70]);
  });

  it("retains the original personal skill levels", () => {
    expect(ORIGINAL_PERSONAL_LEVELS).toEqual([93, 87, 75, 70, 66]);
  });
});