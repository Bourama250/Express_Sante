import { render, screen } from "@testing-library/react";
import WhyChooseUs from "./WhyChooseUs";

test("describes service discovery and coordinated booking without promising immediate assignment", () => {
  render(<WhyChooseUs />);

  expect(
    screen.getByRole("heading", { name: "Care requests, with clear steps" }),
  ).toBeInTheDocument();
  expect(screen.getByText("Explore current care options")).toBeInTheDocument();
  expect(
    screen.getByText("Request an appointment online"),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/professional assignment is not promised immediately/i),
  ).toBeInTheDocument();
});
