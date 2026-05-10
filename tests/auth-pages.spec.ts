import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test.describe("Cal.com Authentication Pages", () => {
  test("should display login page with form fields", async ({ page }) => {
    test.setTimeout(120_000);
    await runSteps({
      page,
      userFlow: "View login page",
      steps: [
        { description: "Navigate to https://app.cal.com/auth/login" },
        {
          description: "Wait for the login form to load",
          waitUntil: "An email input field and a password field are visible",
        },
      ],
      assertions: [
        { assertion: "There is an email or username input field" },
        { assertion: "There is a password input field" },
        {
          assertion:
            "There is a sign-in or login button to submit the form",
        },
      ],
      test,
      expect,
    });
  });

  test("should display signup page with registration options", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await runSteps({
      page,
      userFlow: "View signup page",
      steps: [
        { description: "Navigate to https://app.cal.com/signup" },
        {
          description: "Wait for the signup page to load",
          waitUntil: "A registration form or signup options are visible",
        },
      ],
      assertions: [
        {
          assertion:
            "The page shows a signup form with fields for creating an account, or social login options (Google, etc.)",
        },
      ],
      test,
      expect,
    });
  });

  test("should validate login form inputs", async ({ page }) => {
    test.setTimeout(180_000);
    await runSteps({
      page,
      userFlow: "Validate login form",
      steps: [
        { description: "Navigate to https://app.cal.com/auth/login" },
        {
          description: "Wait for the login form to fully load",
          waitUntil: "An email input field is visible on the page",
        },
        {
          description:
            "Leave the email field empty and click the sign-in or login button",
        },
      ],
      assertions: [
        {
          assertion:
            "The login form shows validation feedback (an error message, required field indicator, or the form remains on the same page indicating validation is required)",
        },
      ],
      test,
      expect,
    });
  });
});
