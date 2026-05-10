import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test.describe("Cal.com Homepage", () => {
  test("should load homepage and display key elements", async ({ page }) => {
    test.setTimeout(120_000);
    await runSteps({
      page,
      userFlow: "Homepage loads correctly",
      steps: [
        { description: "Navigate to https://cal.com" },
        {
          description: "Wait for the page to fully load",
          waitUntil: "The main heading or hero section is visible",
        },
      ],
      assertions: [
        { assertion: "The page displays Cal.com branding or logo" },
        { assertion: "There is a navigation menu visible at the top" },
        {
          assertion:
            "There is a call-to-action button like 'Get Started' or 'Sign Up'",
        },
      ],
      test,
      expect,
    });
  });

  test("should navigate to pricing page", async ({ page }) => {
    test.setTimeout(120_000);
    await runSteps({
      page,
      userFlow: "Navigate to pricing",
      steps: [
        { description: "Navigate to https://cal.com" },
        {
          description: "Click on the 'Pricing' link in the navigation menu",
        },
        {
          description: "Wait for the pricing page to load",
          waitUntil: "Pricing plans or pricing information is visible",
        },
      ],
      assertions: [
        { assertion: "The page shows different pricing tiers or plans" },
        {
          assertion:
            "There is at least one plan with a price displayed (free or paid)",
        },
      ],
      test,
      expect,
    });
  });

  test("should navigate to features or product page", async ({ page }) => {
    test.setTimeout(120_000);
    await runSteps({
      page,
      userFlow: "Explore features",
      steps: [
        { description: "Navigate to https://cal.com" },
        {
          description:
            "Look for and click a navigation link related to 'Product', 'Features', or 'Platform'",
        },
        {
          description: "Wait for the page content to load",
          waitUntil: "Feature descriptions or product information is visible",
        },
      ],
      assertions: [
        {
          assertion:
            "The page displays information about Cal.com features or capabilities",
        },
      ],
      test,
      expect,
    });
  });
});
