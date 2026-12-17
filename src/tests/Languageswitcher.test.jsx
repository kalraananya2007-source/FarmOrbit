import { render, screen } from "@testing-library/react";
import LanguageSwitcher from "../Languageswitcher";
import { LanguageProvider } from "../Languagecontext";

test("shows the language selector in English by default", () => {
  render(
    <LanguageProvider>
      <LanguageSwitcher />
    </LanguageProvider>
  );

  expect(screen.getByRole("combobox", { name: "Select Language" })).toHaveValue("en");
});

test("shows the available language options", () => {
  render(
    <LanguageProvider>
      <LanguageSwitcher />
    </LanguageProvider>
  );

  expect(screen.getByRole("option", { name: "English" })).toBeInTheDocument();
  expect(screen.getByRole("option", { name: /हिंदी/ })).toBeInTheDocument();
  expect(screen.getByRole("option", { name: /ਪੰਜਾਬੀ/ })).toBeInTheDocument();
});
