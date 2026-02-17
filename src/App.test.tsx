import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders the headline", () => {
    // Render the App component
    render(<App />);

    // Check if the Vite + React text is present
    const headline = screen.getByText(/Vite \+ React/i);
    expect(headline).toBeInTheDocument();
  });
});
