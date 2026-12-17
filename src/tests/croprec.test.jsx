import { render, screen } from "@testing-library/react";
import CropRecommendation from "../weather/croprec";

test("shows the crop recommendation heading and instructions", () => {
  render(<CropRecommendation />);

  expect(screen.getByRole("heading", { name: "Crop Recommendation" })).toBeInTheDocument();
  expect(screen.getByText("Find suitable crops based on your farming conditions.")).toBeVisible();
});

test("shows example crops in the crop list", () => {
  render(<CropRecommendation />);

  expect(screen.getByRole("heading", { name: "Wheat" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Rice" })).toBeInTheDocument();
});
