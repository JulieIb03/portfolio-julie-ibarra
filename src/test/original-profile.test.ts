import { describe, expect, it } from "vitest";
import { EDUCATION, EXPERIENCE } from "@/data/profile";
import { getLocalizedExperience } from "@/data/profile-translations";
import { ORIGINAL_PERSONAL_LEVELS, ORIGINAL_PROFESSIONAL_LEVELS } from "@/data/original-profile";

describe("original Netlify resume information", () => {
  it("puts Oblicua first while preserving all five employers", () => {
    expect(EXPERIENCE.map(entry => entry.organization)).toEqual([
      "Oblicua S.A.S", "Instituto Nacional de Salud", "Bilingual Child Care Training",
      "Naska Digital", "Fundación Surcos",
    ]);
  });

  it("ends Instituto Nacional de Salud on August 31, 2026 in both languages", () => {
    const english = getLocalizedExperience("en").find(entry => entry.organization === "Instituto Nacional de Salud");
    const spanish = getLocalizedExperience("es").find(entry => entry.organization === "Instituto Nacional de Salud");
    expect(english?.period).toBe("October 2025 — August 31, 2026");
    expect(spanish?.period).toBe("octubre de 2025 — 31 de agosto de 2026");
    expect(english?.isCurrent).toBe(false);
  });

  it("keeps the employer role association after reordering experience", () => {
    expect(EXPERIENCE[0]?.resumeCopyKey).toBe("resume.experience.job3");
    expect(EXPERIENCE[0]?.role).toBe("Project Manager");
    expect(EXPERIENCE[1]?.resumeCopyKey).toBe("resume.experience.job4");
    expect(EXPERIENCE[1]?.role).toBe("UI/UX Designer");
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