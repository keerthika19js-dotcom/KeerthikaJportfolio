import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

jest.mock("./components/Particle", () => () => null);

test("each navigation item opens its own portfolio page", async () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: "Keerthika J" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Home", exact: true })).toHaveClass("active");
  expect(screen.getByRole("link", { name: "Home", exact: true })).toHaveAttribute(
    "aria-current",
    "page"
  );
  expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/project");
  expect(screen.getAllByRole("link", { name: /Keerthika J on GitHub/ })[0]).toHaveAttribute(
    "href",
    "https://github.com/keerthika19js"
  );
  expect(screen.getAllByRole("link", { name: /Keerthika J on LinkedIn/ })[0]).toHaveAttribute(
    "href",
    "https://linkedin.com/in/keerthika-jeyanth"
  );
  expect(screen.getByRole("link", { name: /Download Resume/ })).toHaveAttribute(
    "href",
    "/Keerthika_J_Resume.pdf"
  );
  expect(screen.queryByText(/Place your PDF/)).not.toBeInTheDocument();

  await userEvent.click(screen.getByRole("link", { name: "View Projects" }));
  expect(screen.getByRole("heading", { name: "Selected Projects" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Projects", exact: true })).toHaveClass("active");
  await userEvent.click(screen.getByRole("link", { name: "Home", exact: true }));
  expect(screen.getByRole("link", { name: "Home", exact: true })).toHaveClass("active");
  await userEvent.click(screen.getByRole("link", { name: "Contact Me" }));
  expect(screen.getByRole("heading", { name: "Get in Touch" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Contact", exact: true })).toHaveClass("active");

  const pages = [
    ["About", "About Me"],
    ["Skills", "Technical Skills"],
    ["Experience", "Experience & Internships"],
    ["Projects", "Selected Projects"],
    ["Achievements", "Coding & Achievements"],
    ["Education", "My Education"],
    ["Contact", "Get in Touch"],
  ];

  for (const [label, heading] of pages) {
    await userEvent.click(screen.getByRole("link", { name: label, exact: true }));
    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: label, exact: true })).toHaveClass("active");
  }

  await userEvent.click(screen.getByRole("link", { name: "Achievements", exact: true }));
  await userEvent.click(screen.getByRole("link", { name: "View Certifications" }));
  expect(screen.getByRole("heading", { name: "My Certifications" })).toBeInTheDocument();
});
