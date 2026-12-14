import { expect, test } from '../fixtures/test';

test.describe('Home hero', () => {
  test('should show the headline, calls to action and the drum animation', async ({ home }) => {
    await home.open();

    await expect(home.heroHeading).toHaveText('Find your rhythm. Share the beat.');
    await expect(home.proposalButton).toHaveAttribute('href', '/#contact');
    await expect(home.gameLink).toHaveAttribute('href', '/#play');
    await expect(home.stage).toBeVisible();
  });

  test('should open WhatsApp in a new tab when the link leads to another site', async ({
    home,
  }) => {
    await home.open();

    await expect(home.heroWhatsApp).toHaveAttribute('target', '_blank');
    await expect(home.heroWhatsApp).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(home.heroWhatsApp).toHaveAccessibleDescription('Opens in a new tab');
  });

  test('should keep the call and on-site links in the same tab when they stay on the site', async ({
    home,
  }) => {
    await home.open();

    await expect(home.heroCall).not.toHaveAttribute('target', /.*/);
    await expect(home.proposalButton).not.toHaveAttribute('target', /.*/);
  });
});
