import { screen } from "@testing-library/react";
import { NextMass } from "@/components/home/next-mass";
import { routes } from "@/content/routes";
import { renderWithProviders } from "@/test/render-with-providers";

describe("NextMass", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("should be able to show only the next Mass with day, time and church", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-10-31T12:00:00Z"));

    renderWithProviders(<NextMass />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Próxima missa",
    );
    expect(screen.getByTestId("next-mass-when")).toHaveTextContent(
      "Amanhã, às 8h30",
    );
    expect(screen.getByTestId("next-mass-date")).toHaveTextContent(
      "Domingo, 1 de novembro",
    );
    expect(screen.getByTestId("next-mass-what")).toHaveTextContent(
      "Missa dominical, na Igreja Matriz.",
    );
    expect(screen.getAllByTestId("next-mass-when")).toHaveLength(1);
  });

  it("should be able to link to the full timetable", () => {
    renderWithProviders(<NextMass />);

    expect(
      screen.getByRole("link", { name: "Ver todos os horários" }),
    ).toHaveAttribute("href", routes.schedule);
  });

  it("should be able to say today in the parish time zone", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    // 21:30 UTC on Wednesday is 18:30 in Sao Paulo, before the 19h Mass.
    vi.setSystemTime(new Date("2026-11-04T21:30:00Z"));

    renderWithProviders(<NextMass />);

    expect(screen.getByTestId("next-mass-when")).toHaveTextContent(
      "Hoje, às 19h",
    );
  });

  it("should be able to move on once today's Mass has started", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    // 23:30 UTC on Sunday is 20:30 in Sao Paulo, after the last Sunday Mass.
    vi.setSystemTime(new Date("2026-11-01T23:30:00Z"));

    renderWithProviders(<NextMass />);

    expect(screen.getByTestId("next-mass-when")).toHaveTextContent(
      "Quarta-feira, às 19h",
    );
  });

  it("should be able to use the locale time format", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-11-04T12:00:00Z"));

    renderWithProviders(<NextMass />, { locale: "en" });

    expect(screen.getByTestId("next-mass-when")).toHaveTextContent(
      "Today, at 7:00 PM",
    );
  });
});
