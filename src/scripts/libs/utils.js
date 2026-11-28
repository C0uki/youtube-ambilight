const getOS = () => {
  try {
    const list = [
      { match: 'window', name: 'Windows' },
      { match: 'mac', name: 'Mac' },
      { match: 'cros', name: 'Chrome OS' },
      { match: 'ubuntu', name: 'Ubuntu (Linux)' },
      { match: 'android', name: 'Android' },
      { match: 'ios', name: 'iOS' },
      { match: 'x11', name: 'Linux' },
    ];
    const ua = globalThis.navigator.userAgent;
    const os = list.find((os) => ua.toLowerCase().indexOf(os.match) >= 0);
    return os ? os.name : '';
  } catch {
    return null;
  }
};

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

const getBrowserVersion = () => {
  try {
    const browserName = getBrowser();
    const browserUA = browsersUAList.find(
      (browser) => browserName === browser.name
    ).ua;
    const ua = globalThis.navigator.userAgent;
    const matches = ua.match(`${browserUA}/([0-9.]+)`);
    return matches.length === 2 ? matches[1] : ua;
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

// The feedback links are hidden while this url is empty
const feedbackFormUrl =
  'https://docs.google.com/forms/d/e/1FAIpQLSfYveg2TZCc6hWnymdMT4SLBwIXhTPfSZPJq-QpVgjMLEzuCw/viewform';
const feedbackFormEntries = {
  type: 'entry.177795283',
  version: 'entry.568005210',
  os: 'entry.297943706',
  browser: 'entry.88861104',
  browserVersion: 'entry.1829116107',
};
const feedbackFormUninstallType = 'アンインストールの理由';

export const getFeedbackFormLink = ({ uninstall = false } = {}) => {
  if (!feedbackFormUrl) return '';

  const params = new URLSearchParams({ usp: 'pp_url' });
  if (uninstall)
    params.set(feedbackFormEntries.type, feedbackFormUninstallType);
  params.set(feedbackFormEntries.version, getVersion() || '');
  params.set(feedbackFormEntries.os, getOS() || '');
  params.set(feedbackFormEntries.browser, getBrowser() || '');
  params.set(feedbackFormEntries.browserVersion, getBrowserVersion() || '');
  return `${feedbackFormUrl}?${params}`;
};

export const getPrivacyPolicyLink = () =>
  'https://github.com/C0uki/youtube-ambilight/blob/develop/PRIVACY-POLICY.md';
