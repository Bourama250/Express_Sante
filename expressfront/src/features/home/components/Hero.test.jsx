import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import Hero from "./Hero";

function CurrentRoute() {
  const location = useLocation();
  return <output>{location.pathname}</output>;
}

test("Book a Service opens the booking route", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/reserver" element={<CurrentRoute />} />
      </Routes>
    </MemoryRouter>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Book a Service" }));

  expect(screen.getByText("/reserver")).toBeInTheDocument();
});

test("Explore Services opens the services route", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/services" element={<CurrentRoute />} />
      </Routes>
    </MemoryRouter>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Explore Services" }));

  expect(screen.getByText("/services")).toBeInTheDocument();
});
