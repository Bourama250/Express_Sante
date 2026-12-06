import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { apiFetch } from "../../../shared/api/httpClient";
import Services from "./ServicesPage";

jest.mock("../../../shared/api/httpClient", () => ({
  apiFetch: jest.fn(),
}));

function CurrentRoute() {
  const location = useLocation();
  return (
    <output>
      {location.pathname}
      {location.search}
    </output>
  );
}

test("Book opens the selected service booking page", async () => {
  apiFetch.mockResolvedValue({
    ok: true,
    json: async () => [
      { id: 42, nom: "Home visit", prix: 100, description: "Care at home" },
    ],
  });

  render(
    <MemoryRouter
      initialEntries={["/services"]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/services" element={<Services />} />
        <Route path="/reserver" element={<CurrentRoute />} />
      </Routes>
    </MemoryRouter>,
  );

  fireEvent.click(await screen.findByRole("button", { name: "Book" }));
  expect(screen.getByText("/reserver?serviceId=42")).toBeInTheDocument();
});
