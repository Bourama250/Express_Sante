import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import PublicFooter from "./PublicFooter";

test("renders working public navigation and booking links", () => {
  render(
    <MemoryRouter>
      <PublicFooter />
    </MemoryRouter>,
  );

  expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
  expect(screen.getByRole("link", { name: "Services" })).toHaveAttribute(
    "href",
    "/services",
  );
  expect(
    screen.getByRole("link", { name: "How it works" }),
  ).toHaveAttribute("href", "/#how-it-works");
  expect(screen.getByRole("link", { name: "FAQ" })).toHaveAttribute(
    "href",
    "/#faq",
  );
  expect(screen.getByRole("link", { name: "Book a Service" })).toHaveAttribute(
    "href",
    "/reserver",
  );
});

test("does not display unverified contact details or nonexistent legal links", () => {
  render(
    <MemoryRouter>
      <PublicFooter />
    </MemoryRouter>,
  );

  expect(screen.queryByText(/\+223/)).not.toBeInTheDocument();
  expect(screen.queryByText(/contact@/)).not.toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /privacy|terms/i })).toBeNull();
});
