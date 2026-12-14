import { PAGES } from '@shared/testing/fixtures';
import { type IPrivacyPageDto } from './i-privacy-page';
import { PrivacyPageModel, paragraphsOf } from './privacy-page.model';

describe('PrivacyPageModel', () => {
  const dto: IPrivacyPageDto = PAGES.privacy;

  it('should split a section into its paragraphs when its text has line breaks', () => {
    const model = new PrivacyPageModel(dto);

    expect(model.sections[0]?.paragraphs).toHaveLength(2);
    expect(model.sections[0]?.heading).toBe('What we collect');
  });

  it('should keep a section’s points when it lists any', () => {
    const model = new PrivacyPageModel(dto);
    const receivers = model.sections.find((section) => section.heading === 'Who receives it');

    expect(receivers?.points.length).toBeGreaterThan(0);
  });

  it('should link the contact’s email when it is given', () => {
    const model = new PrivacyPageModel(dto);

    expect(model.contact.mailLink).toBe('mailto:contact@taalyatra.in');
    expect(model.contact.name).toBe('Dinesh Balu Patole');
  });

  it('should leave the link empty when the contact has no email', () => {
    const model = new PrivacyPageModel({ ...dto, contact: { ...dto.contact, email: '  ' } });

    expect(model.contact.mailLink).toBe('');
  });

  it('should drop empty points when the owner leaves a blank one', () => {
    const model = new PrivacyPageModel({
      ...dto,
      sections: [{ heading: 'A', text: 'B', points: ['One', ' ', ''] }],
    });

    expect(model.sections[0]?.points).toEqual(['One']);
  });
});

describe('paragraphsOf', () => {
  it('should trim each line and drop empty ones when given text with blank lines', () => {
    expect(paragraphsOf(' First \n\n Second\n')).toEqual(['First', 'Second']);
  });
});
