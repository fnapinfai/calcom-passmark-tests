import { test, expect, devices } from "@playwright/test";
import { runSteps } from "passmark";

const iPhone = devices["iPhone 13"];

test.use({
  ...iPhone,
  browserName: "chromium",
});

test.describe("Cal.com Responsive Design", () => {
  test("should display mobile-friendly layout", async ({ page }) => {
    test.setTimeout(120_000);
    await runSteps({
      page,
      userFlow: "Mobile homepage view",
      steps: [
        { description: "Navigate to https://cal.com" },
        {
          description: "Wait for the page to fully load",
          waitUntil: "The page content is visible",
        },
      ],
      assertions: [
        {
          assertion:
            "The page is displayed in a mobile-friendly layout without horizontal scrolling or overlapping elements",
        },
        {
          assertion:
            "There is a hamburger menu icon or mobile navigation toggle visible, or the navigation is appropriately adapted for mobile",
        },
      ],
      test,
      expect,
    });
  });

  test("should navigate to pricing on mobile", async ({ page }) => {
    test.setTimeout(120_000);
    await runSteps({
      page,
      userFlow: "Mobile pricing page",
      steps: [
        { description: "Navigate to https://cal.com" },
        {
          description: "Wait for the page to load",
          waitUntil: "Page content is visible",
        },
        {
          description:
            "Click on 'Pricing' in the navigation menu or footer",
        },
        {
          description: "Wait for the pricing page to load",
          waitUntil: "Pricing information is visible",
        },
      ],
      assertions: [
        {
          assertion:
            "The pricing page is displayed in a mobile-friendly layout showing pricing plans or pricing information",
        },
      ],
      test,
      expect,
    });
  });
});
