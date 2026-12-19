import { screen } from "@testing-library/react";
import { communities } from "@/content/communities";
import { routes, sacramentLink } from "@/content/routes";
import HomePage from "@/pages/index";
import { renderWithProviders } from "@/test/render-with-providers";

describe("Home page", () => {
  it("should be able to render the main heading", () => {
    renderWithProviders(<HomePage />, { pathname: "/" });

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Paróquia Santo Antônio de Pádua",
    );
  });

  it("should be able to reach the main tasks from the home page", () => {
    renderWithProviders(<HomePage />);

    expect(
      screen.getByRole("link", { name: "Horários de missa" }),
    ).toHaveAttribute("href", routes.schedule);
    expect(screen.getByRole("link", { name: "Batizado" })).toHaveAttribute(
      "href",
      sacramentLink("baptism"),
    );
  });

  it("should be able to show the parish sections with real content", () => {
    renderWithProviders(<HomePage />);

    expect(screen.getByTestId("next-mass")).toBeInTheDocument();
    expect(screen.queryByTestId("parish-notice")).not.toBeInTheDocument();
    expect(screen.getByTestId("parish-agenda")).toBeInTheDocument();
    expect(screen.getAllByTestId("history-milestone")).toHaveLength(3);
    expect(screen.getAllByTestId("community-roll-item")).toHaveLength(
      communities.length,
    );
    expect(screen.getAllByTestId("ministry-roll-group").length).toBeGreaterThan(
      1,
    );
    expect(screen.getAllByTestId("contact-channel")).toHaveLength(5);
    expect(screen.getByTestId("visit-map")).toHaveAttribute(
      "src",
      expect.stringContaining("output=embed"),
    );
  });
});
