import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import BookingFormPage from "./BookingFormPage";

function RegistrationDestination() {
  const location = useLocation();
  return <output>{JSON.stringify(location.state?.from)}</output>;
}

test("shows selected service and retains booking details when patient registration is needed", () => {
  render(
    <MemoryRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      initialEntries={[
        {
          pathname: "/reserver",
          search: "?serviceId=12",
          state: {
            service: {
              id: 12,
              nom: "Consultation à domicile",
              prix: 12000,
              description: "Visite à domicile",
            },
          },
        },
      ]}
    >
      <Routes>
        <Route path="/reserver" element={<BookingFormPage />} />
        <Route path="/add" element={<RegistrationDestination />} />
      </Routes>
    </MemoryRouter>,
  );

  expect(screen.getByRole("heading", { name: "Consultation à domicile" })).toBeInTheDocument();
  const appointmentDate = screen.getByLabelText("Date et heure du rendez-vous");
  expect(appointmentDate).toBeInTheDocument();
  fireEvent.change(appointmentDate, { target: { value: "2026-12-01T10:30" } });
  fireEvent.click(screen.getByRole("button", { name: "Créer un compte patient" }));

  expect(screen.getByText(/"pathname":"\/reserver"/)).toBeInTheDocument();
  expect(screen.getByText(/"search":"\?serviceId=12"/)).toBeInTheDocument();
  expect(screen.getByText(/"appointmentDate":"2026-12-01T10:30"/)).toBeInTheDocument();
});
