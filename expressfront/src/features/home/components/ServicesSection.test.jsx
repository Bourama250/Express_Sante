import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { listAvailableServices } from "../../services/api/servicesApi";
import ServicesSection from "./ServicesSection";

jest.mock("../../services/api/servicesApi", () => ({
  listAvailableServices: jest.fn(),
}));

function CurrentRoute() {
  const location = useLocation();
  return <output>{location.pathname}{location.search}</output>;
}

function renderServicesSection() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<ServicesSection />} />
        <Route path="/reserver" element={<CurrentRoute />} />
      </Routes>
    </MemoryRouter>,
  );
}

test("renders available backend services and opens their booking route", async () => {
  listAvailableServices.mockResolvedValue({
    ok: true,
    json: async () => [
      {
        id: 42,
        nom: "Home visit",
        prix: 100,
        description: "Care at home",
      },
    ],
  });

  renderServicesSection();

  fireEvent.click(await screen.findByRole("button", { name: "Book" }));
  expect(screen.getByText("/reserver?serviceId=42")).toBeInTheDocument();
});

test("shows an empty state when no services are available", async () => {
  listAvailableServices.mockResolvedValue({
    ok: true,
    json: async () => [],
  });

  renderServicesSection();

  expect(
    await screen.findByText("No services are currently available."),
  ).toBeInTheDocument();
});

test("shows an error state when services cannot be loaded", async () => {
  listAvailableServices.mockRejectedValue(new Error("Network error"));
  const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});

  renderServicesSection();

  expect(
    await screen.findByText(
      "Available services could not be loaded. Please try again later.",
    ),
  ).toHaveAttribute("role", "alert");
  consoleError.mockRestore();
});
