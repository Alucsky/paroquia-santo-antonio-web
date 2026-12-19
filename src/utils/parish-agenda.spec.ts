import { getParishAgenda } from "@/utils/parish-agenda";

const key = (date: { year: number; month: number; day: number }) =>
  date.year * 10_000 + date.month * 100 + date.day;

describe("parish agenda", () => {
  it("should be able to list the next monthly dates in order", () => {
    const agenda = getParishAgenda(new Date("2026-11-04T12:00:00Z"));
    const keys = agenda.map((entry) => key(entry.date));

    expect(keys).toEqual([...keys].sort((a, b) => a - b));
    expect(agenda.map((entry) => entry.id)).toEqual(
      expect.arrayContaining([
        "sacred-heart-mass",
        "eucharistic-adoration",
        "baptism",
      ]),
    );
    expect(agenda[0].date).toEqual({ year: 2026, month: 11, day: 6 });
  });

  it("should be able to move the patron days to next year after June", () => {
    const agenda = getParishAgenda(new Date("2026-11-04T12:00:00Z"));

    expect(agenda.find((entry) => entry.id === "trezena")).toEqual({
      id: "trezena",
      date: { year: 2027, month: 6, day: 1 },
      time: null,
    });
    expect(agenda.find((entry) => entry.id === "patron-feast")?.date).toEqual({
      year: 2027,
      month: 6,
      day: 13,
    });
  });

  it("should be able to keep the patron days in the same year before June", () => {
    const agenda = getParishAgenda(new Date("2026-05-20T12:00:00Z"));

    expect(agenda.find((entry) => entry.id === "trezena")?.date.year).toBe(
      2026,
    );
    expect(agenda.find((entry) => entry.id === "patron-feast")?.date.year).toBe(
      2026,
    );
  });
});
