import { PRIVACY_LINK_LABEL, PROPOSAL_PRIVACY_NOTE } from './privacy.constants';

describe('privacy constants', () => {
  it('should name the policy when a link points to it', () => {
    expect(PRIVACY_LINK_LABEL).toBe('Privacy policy');
  });

  it('should say what the form’s details are for, as one sentence', () => {
    expect(PROPOSAL_PRIVACY_NOTE).toMatch(
      /^We use these details only to reply about your event\.$/u,
    );
  });
});
