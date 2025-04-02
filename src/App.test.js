import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders custom link", () => {
  render(<App />);
  const linkElement = screen.getByText(/Ben Shapiro is a Dork!/i);
  expect(linkElement).toBeInTheDocument();
});
