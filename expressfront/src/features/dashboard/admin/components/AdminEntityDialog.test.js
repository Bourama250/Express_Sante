import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import AdminEntityDialog from "./AdminEntityDialog";
import { apiClient } from "../../../../shared/api/httpClient";

jest.mock("../../../../shared/api/httpClient", () => ({
  apiClient: {
    post: jest.fn(),
    patch: jest.fn(),
  },
}));

test("creates a blog article from the admin dialog", async () => {
  const saved = jest.fn();
  const close = jest.fn();
  apiClient.post.mockResolvedValue({
    data: { id: 3, titre: "Health update", description: "Latest news" },
  });

  render(
    <AdminEntityDialog
      type="blog"
      item={null}
      onClose={close}
      onSaved={saved}
    />,
  );

  fireEvent.change(screen.getByLabelText("Titre"), {
    target: { value: "Health update" },
  });
  fireEvent.change(screen.getByLabelText("Contenu"), {
    target: { value: "Latest news" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Enregistrer" }));

  await waitFor(() => {
    expect(apiClient.post).toHaveBeenCalledWith("/express/blog", {
      titre: "Health update",
      description: "Latest news",
    });
    expect(saved).toHaveBeenCalledWith(
      { id: 3, titre: "Health update", description: "Latest news" },
      false,
    );
    expect(close).toHaveBeenCalled();
  });
});

test("updates an existing service using PATCH", async () => {
  const saved = jest.fn();
  const updated = { id: 5, nom: "Home visit", prix: 45 };
  apiClient.patch.mockResolvedValue({ data: updated });

  render(
    <AdminEntityDialog
      type="service"
      item={{ id: 5, nom: "Home visit", prix: 30 }}
      onClose={jest.fn()}
      onSaved={saved}
    />,
  );

  fireEvent.change(screen.getByLabelText("Prix"), {
    target: { value: "45" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Enregistrer" }));

  await waitFor(() => {
    expect(apiClient.patch).toHaveBeenCalledWith("/express/service/5", {
      nom: "Home visit",
      prix: 45,
    });
    expect(saved).toHaveBeenCalledWith(updated, true);
  });
});
