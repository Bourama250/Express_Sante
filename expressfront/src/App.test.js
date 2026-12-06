import { render, screen } from "@testing-library/react";
import App from "./app/App";
import { apiFetch } from "./shared/api/httpClient";
jest.mock("./shared/maps/MapboxMap", () => {
  return function MockMap() {
    return <div data-testid="map-placeholder">Map placeholder</div>;
  };
});

test("renders the Express Santé landing page", () => {
  render(<App />);

  expect(
    screen.getByText(/Prendre soin de vous,\s*chez vous/i),
  ).toBeInTheDocument();
});

test("apiFetch rewrites backend URLs without adding authentication headers", async () => {
  const originalFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({ ok: true });

  await apiFetch("http://localhost:8081/express/services");

  expect(global.fetch).toHaveBeenCalledWith(
    "/express/services",
    expect.objectContaining({
      headers: expect.objectContaining({
        "Content-Type": "application/json",
      }),
    }),
  );
  expect(global.fetch.mock.calls[0][1].headers).not.toHaveProperty(
    "Authorization",
  );

  global.fetch = originalFetch;
});
