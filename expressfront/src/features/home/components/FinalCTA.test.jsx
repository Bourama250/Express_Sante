import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import FinalCTA from "./FinalCTA";

function CurrentRoute() {
  const location = useLocation();
  return <output>{location.pathname}</output>;
}

test("shows the approved CTA heading and navigates to booking", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<FinalCTA />} />
        <Route path="/reserver" element={<CurrentRoute />} />
      </Routes>
    </MemoryRouter>,
  );

  expect(
    screen.getByRole("heading", { name: "Your Health. Our Priority." }),
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Book a Service" }));

  expect(screen.getByText("/reserver")).toBeInTheDocument();
});
