const browsersUAList = [
  { ua: 'Firefox', name: 'Firefox' },
  { ua: 'OPR', name: 'Opera' },
  { ua: 'Edg', name: 'Edge' },
  { ua: 'Chrome', name: 'Chrome' },
];

export const getBrowser = () => {
  try {
    const ua = globalThis.navigator.userAgent;
    const browser = browsersUAList.find(
      (browser) => ua.indexOf(browser.ua) >= 0
    );
    return browser ? browser.name : '';
  } catch {
    return null;
  }
};

export const getVersion = () => {
  try {
    return (chrome.runtime.getManifest() || {}).version;
  } catch {
    return null;
  }
};

// TODO: Set the feedback form url before publishing. The feedback links are hidden while it is empty.
const feedbackFormUrl = '';
export const getFeedbackFormLink = () => feedbackFormUrl;

export const getPrivacyPolicyLink = () =>
  'https://github.com/C0uki/youtube-ambilight/blob/develop/PRIVACY-POLICY.md';
