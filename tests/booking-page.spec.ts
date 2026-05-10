import { test, expect } from "@playwright/test";
import { runSteps } from "passmark";

test.describe("Cal.com Booking Flow", () => {
  test("should load a public booking page", async ({ page }) => {
    test.setTimeout(120_000);
    await runSteps({
      page,
      userFlow: "Load public booking page",
      steps: [
        {
          description: "Navigate to https://cal.com/rick/get-rick-rolled",
        },
        {
          description: "Wait for the booking page to load",
          waitUntil:
            "A calendar or time slot selection interface is visible, or an event type description is shown",
        },
      ],
      assertions: [
        {
          assertion:
            "The page shows a scheduling interface with available dates or time slots, or shows event information",
        },
      ],
      test,
      expect,
    });
  });

  test("should display available time slots when a date is selected", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    await runSteps({
      page,
      userFlow: "Select date and view time slots",
      steps: [
        {
          description: "Navigate to https://cal.com/rick/get-rick-rolled",
        },
        {
          description: "Wait for the calendar to be visible",
          waitUntil: "A calendar widget with dates is visible on the page",
        },
        {
          description:
            "Click on an available date in the calendar (a date that is not grayed out or disabled)",
        },
        {
          description: "Wait for time slots to appear",
          waitUntil: "Time slot options are displayed",
        },
      ],
      assertions: [
        {
          assertion:
            "Available time slots are shown with specific times (like 9:00, 10:00, etc.)",
        },
      ],
      test,
      expect,
    });
  });

  test("should open booking form when a time slot is selected", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    await runSteps({
      page,
      userFlow: "Select time slot and see booking form",
      steps: [
        {
          description: "Navigate to https://cal.com/rick/get-rick-rolled",
        },
        {
          description: "Wait for the calendar to be visible",
          waitUntil: "A calendar widget with dates is visible",
        },
        {
          description: "Click on an available date in the calendar",
        },
        {
          description: "Wait for time slots to appear",
          waitUntil: "Time slot buttons are visible",
        },
        {
          description: "Click on the first available time slot",
        },
        {
          description: "Wait for the booking form to appear",
          waitUntil:
            "A form with input fields for name and email is visible, or a confirmation button appears",
        },
      ],
      assertions: [
        {
          assertion:
            "A booking form is displayed with fields for entering name and email, or a confirmation/booking step is shown",
        },
      ],
      test,
      expect,
    });
  });
});
