import { render, screen } from "@testing-library/react";
import ClinicLocation from "./ClinicLocation";

test("shows a clear placeholder instead of unverified clinic details or a map", () => {
  render(<ClinicLocation />);

  expect(
    screen.getByRole("heading", { name: "Find our clinic" }),
  ).toBeInTheDocument();
  expect(
    screen.getByText("Clinic details are not yet published"),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/A map is omitted until the clinic’s precise location is confirmed/i),
  ).toBeInTheDocument();
  expect(screen.queryByRole("region", { name: /map/i })).not.toBeInTheDocument();
});
