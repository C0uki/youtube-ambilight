import { getBrowser, getFeedbackFormLink } from './libs/utils';

chrome.runtime.onInstalled.addListener(function (details) {
  if (details.reason !== 'install' && details.reason !== 'update') return;

  if (chrome.runtime.setUninstallURL) {
    const feedbackFormLink = getFeedbackFormLink({ uninstall: true });
    if (feedbackFormLink) chrome.runtime.setUninstallURL(feedbackFormLink);
  }

  if (details.reason === 'install' && getBrowser() === 'Firefox') {
    chrome.runtime.openOptionsPage();
  }
});

chrome.action.onClicked.addListener(function () {
  chrome.runtime.openOptionsPage();
});
