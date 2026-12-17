import { render, screen } from "@testing-library/react";
import Profile from "../components/profile";

test("shows the farmer profile heading and edit button", () => {
  render(<Profile />);

  expect(screen.getByRole("heading", { name: "Farmer Profile" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Edit Profile" })).toBeVisible();
});

test("shows the default profile details", () => {
  render(<Profile />);

  expect(screen.getByText("Rahul Kumar")).toBeInTheDocument();
  expect(screen.getByText("rahul@example.com")).toBeInTheDocument();
});
