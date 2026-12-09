import { fireEvent, render, screen } from "@testing-library/react";
import FAQ from "./FAQ";

test("renders accessible expandable questions with verified booking guidance", () => {
  render(<FAQ />);

  const bookingQuestion = screen.getByText("How do I request a service?");
  expect(bookingQuestion.tagName).toBe("SUMMARY");
  expect(bookingQuestion.closest("details")).not.toHaveAttribute("open");

  fireEvent.click(bookingQuestion);

  expect(bookingQuestion.closest("details")).toHaveAttribute("open");
  expect(
    screen.getByText(/A patient account is required to save and pay for a reservation/i),
  ).toBeInTheDocument();
});

test("does not invent confirmation, service availability, or cancellation policy", () => {
  render(<FAQ />);

  expect(
    screen.getByText(/a specific professional or immediate assignment is not guaranteed/i),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/only after the backend verifies the reservation status/i),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Cancellation and rescheduling instructions are not currently published/i),
  ).toBeInTheDocument();
});
