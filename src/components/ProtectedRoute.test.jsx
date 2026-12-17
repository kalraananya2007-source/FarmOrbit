import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import { useAuth } from "../context/AuthContext";

jest.mock("../context/AuthContext", () => ({
  useAuth: jest.fn(),
}));

function renderProtectedRoute(authState, initialPath = "/farmer") {
  useAuth.mockReturnValue(authState);
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/farmer" element={<p>Protected dashboard</p>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

describe("ProtectedRoute", () => {
  test("shows a loading message while the session is checked", () => {
    renderProtectedRoute({ loading: true, isLoggedIn: false });
    expect(screen.getByText(/checking authentication/i)).toBeInTheDocument();
  });

  test("redirects a logged-out visitor to the login page", () => {
    renderProtectedRoute({ loading: false, isLoggedIn: false });
    expect(screen.getByText("Login page")).toBeInTheDocument();
  });

  test("renders the protected page for a logged-in visitor", () => {
    renderProtectedRoute({ loading: false, isLoggedIn: true });
    expect(screen.getByText("Protected dashboard")).toBeInTheDocument();
  });
});
