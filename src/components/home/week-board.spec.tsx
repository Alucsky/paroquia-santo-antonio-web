import { screen, within } from "@testing-library/react";
import { WeekBoard } from "@/components/home/week-board";
import { routes } from "@/content/routes";
import { renderWithProviders } from "@/test/render-with-providers";

describe("WeekBoard", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("should be able to show the seven days with today marked", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-11-04T12:00:00Z"));

    renderWithProviders(<WeekBoard />);

    const days = screen.getAllByTestId("week-board-day");
    expect(days).toHaveLength(7);

    const today = days.filter((day) => day.dataset.today === "true");
    expect(today).toHaveLength(1);
    expect(today[0]).toHaveAttribute("aria-current", "date");
    expect(today[0]).toHaveTextContent("Quarta-feira");
    expect(today[0]).toHaveTextContent("hoje");
    expect(today[0]).toHaveTextContent("19h");
    expect(within(today[0]).getByText("4")).toBeInTheDocument();
  });

  it("should be able to keep the Sunday Masses and say when a day has none", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-11-04T12:00:00Z"));

    renderWithProviders(<WeekBoard />);

    const [sunday] = screen.getAllByTestId("week-board-day");
    expect(sunday).toHaveTextContent("Domingo");
    expect(sunday).toHaveTextContent("8h30 e 19h");
    expect(
      screen
        .getAllByTestId("week-board-day")
        .some((day) => day.dataset.empty === "true"),
    ).toBe(true);
  });

  it("should be able to announce the next celebration and link to every time", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-10-31T12:00:00Z"));

    renderWithProviders(<WeekBoard />);

    expect(screen.getByTestId("week-board-next")).toHaveTextContent(
      "Próxima celebração: Amanhã, às 8h30. Missa dominical.",
    );
    expect(
      screen.getByRole("link", { name: /Todos os horários/ }),
    ).toHaveAttribute("href", routes.schedule);
  });

  it("should be able to use the locale time format", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-11-04T12:00:00Z"));

    renderWithProviders(<WeekBoard />, { locale: "en" });

    expect(screen.getByTestId("week-board-next")).toHaveTextContent(
      "Next celebration: Today, at 7:00 PM.",
    );
  });
});
