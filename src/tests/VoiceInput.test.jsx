import { render, screen } from "@testing-library/react";
import { spokenToEmail, spokenToPhone } from "../VoiceInput";

test("converts spoken email words into an email address", () => {
  render(<p>{spokenToEmail("John at the rate Gmail dot com")}</p>);

  expect(screen.getByText("john@gmail.com")).toHaveTextContent("john@gmail.com");
});

test("removes spaces and symbols from a spoken phone number", () => {
  render(<p>{spokenToPhone("98765 43210")}</p>);

  expect(screen.getByText("9876543210")).toHaveTextContent("9876543210");
});
