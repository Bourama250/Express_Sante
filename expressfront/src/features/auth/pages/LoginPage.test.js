import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Ajoutpatient from "../../users/components/UserForm";
import Login from "./LoginPage";

test("the login page signup button opens the user registration form", () => {
  render(
    <MemoryRouter initialEntries={["/login"]}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/add" element={<Ajoutpatient />} />
      </Routes>
    </MemoryRouter>,
  );

  fireEvent.click(screen.getByRole("button", { name: "S’inscrire" }));

  expect(
    screen.getByRole("heading", { name: "Créer un utilisateur" }),
  ).toBeInTheDocument();
});

test("the login page can show and hide the password", () => {
  render(
    <MemoryRouter initialEntries={["/login"]}>
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    </MemoryRouter>,
  );

  const passwordInput = screen.getByLabelText("Mot de passe");
  expect(passwordInput).toHaveAttribute("type", "password");

  fireEvent.click(screen.getByRole("button", { name: "Afficher" }));
  expect(passwordInput).toHaveAttribute("type", "text");

  fireEvent.click(screen.getByRole("button", { name: "Masquer" }));
  expect(passwordInput).toHaveAttribute("type", "password");
});
