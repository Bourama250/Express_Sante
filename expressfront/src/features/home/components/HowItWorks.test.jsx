import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import HowItWorks from "./HowItWorks";

function CurrentRoute() {
  const location = useLocation();
  return <output>{location.pathname}</output>;
}

test("explains booking steps and keeps payment separate from reservation confirmation", () => {
  render(
    <MemoryRouter>
      <HowItWorks />
    </MemoryRouter>,
  );

  expect(screen.getByText("Choose a service")).toBeInTheDocument();
  expect(screen.getByText("Schedule an appointment")).toBeInTheDocument();
  expect(screen.getByText("Complete payment")).toBeInTheDocument();
  expect(screen.getByText("Receive care")).toBeInTheDocument();
  expect(
    screen.getByText(/reservation is confirmed only after the backend verifies it/i),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/assignment is coordinated through the platform/i),
  ).toBeInTheDocument();
});

test("Start booking opens the booking route", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<HowItWorks />} />
        <Route path="/reserver" element={<CurrentRoute />} />
      </Routes>
    </MemoryRouter>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Start booking" }));

  expect(screen.getByText("/reserver")).toBeInTheDocument();
});
