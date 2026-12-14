import { expect, test } from '../fixtures/test';

const TITLE = 'Privacy policy — Taal Yatra';
const HEADING = 'Your details, looked after.';

/** The privacy policy (0032): reachable from every page and the form, downloadable, accessible. */
test.describe('Privacy policy', () => {
  test('should open directly with the contact and every part of the policy', async ({
    innerPages,
  }) => {
    const privacy = innerPages.privacy;
    await privacy.open();

    await expect(privacy.page).toHaveTitle(TITLE);
    await expect(privacy.heading).toHaveText(HEADING);
    await expect(
      privacy.page.getByRole('heading', { name: 'Who we are and how to reach us' }),
    ).toBeVisible();
    await expect(
      privacy.page.getByRole('main').getByRole('link', { name: 'contact@taalyatra.in' }),
    ).toHaveAttribute('href', 'mailto:contact@taalyatra.in');
    await expect(privacy.page.getByRole('heading', { name: 'How long we keep it' })).toBeVisible();
  });

  test('should be reached from the footer of the home page', async ({ home, innerPages }) => {
    await home.open();

    await home.page
      .getByRole('contentinfo')
      .getByRole('link', { name: 'Privacy', exact: true })
      .click();

    await expect(innerPages.privacy.heading).toHaveText(HEADING);
  });

  test('should be linked under the proposal form, with what the details are for', async ({
    home,
  }) => {
    await home.open('contact');

    await expect(home.contactSection).toContainText(
      'We use these details only to reply about your event.',
    );
    await expect(home.contactSection.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute(
      'href',
      '/privacy',
    );
  });

  test('should open the print window when Download PDF is pressed', async ({ innerPages }) => {
    const privacy = innerPages.privacy;
    // The real print window would block the test; count the calls instead.
    await privacy.page.addInitScript(() => {
      Reflect.set(window, 'print', () => {
        Reflect.set(window, '__printed', Number(Reflect.get(window, '__printed') ?? 0) + 1);
      });
    });
    await privacy.open();

    await privacy.page.getByRole('button', { name: 'Download PDF' }).click();

    // The click handler prints at once, so the count is final when the click returns.
    const printed = await privacy.page.evaluate(() => Number(Reflect.get(window, '__printed')));
    expect(printed).toBe(1);
  });

  test('should have no WCAG 2.2 AA violations', async ({ innerPages, axe }) => {
    const privacy = innerPages.privacy;
    await privacy.open();
    await expect(privacy.heading).toBeVisible();

    const results = await axe().analyze();

    expect(results.violations).toEqual([]);
  });
});
