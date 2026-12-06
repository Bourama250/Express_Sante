import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { apiFetch } from "../../../shared/api/httpClient";
import PatientBookingsPanel from "./PatientBookingsPanel";

jest.mock("../../../shared/api/httpClient", () => ({
  apiFetch: jest.fn(),
}));

test("loads patient booking/payment histories and shares GPS for a confirmed booking", async () => {
  apiFetch.mockImplementation((url, options = {}) => {
    if (options.method === "PUT") {
      return Promise.resolve({ ok: true, json: async () => ({}) });
    }
    const records = {
      "/express/patient/reservations/upcoming": [
        {
          id: 8,
          date: "2026-12-01T10:30:00",
          statut: "CONFIRMED",
          service: { nom: "Visite à domicile" },
        },
      ],
      "/express/patient/reservations/history": [
        {
          id: 8,
          date: "2026-12-01T10:30:00",
          statut: "CONFIRMED",
          service: { nom: "Visite à domicile" },
        },
      ],
      "/express/patient/payments": [
        {
          id: 3,
          date: "2026-11-01T09:00:00",
          montant: 12000,
          mode: "stripe",
          statut: "PAID",
        },
      ],
    };
    return Promise.resolve({ ok: true, json: async () => records[url] });
  });
  Object.defineProperty(navigator, "geolocation", {
    configurable: true,
    value: {
      getCurrentPosition: (success) =>
        success({ coords: { latitude: 12.6, longitude: -8.0 } }),
    },
  });

  render(<PatientBookingsPanel />);

  expect(await screen.findAllByText("Visite à domicile")).toHaveLength(2);
  expect(screen.getByText("12000 USD")).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", { name: "Partager ma position GPS" }),
  );

  expect(await screen.findByRole("status")).toHaveTextContent(
    "Votre position a été partagée",
  );
  await waitFor(() => {
    expect(apiFetch).toHaveBeenCalledWith(
      "/express/reservation/8/location",
      expect.objectContaining({
        method: "PUT",
        body: JSON.stringify({ latitude: 12.6, longitude: -8.0 }),
      }),
    );
  });
});
