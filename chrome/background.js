// Hate of AI Blocker — background service worker
// Just makes sure the default on/off state exists.

const api = typeof browser !== "undefined" ? browser : chrome;

api.runtime.onInstalled.addListener(() => {
  api.storage.local.get({ hoabEnabled: true }).then((res) => {
    if (res.hoabEnabled === undefined) {
      api.storage.local.set({ hoabEnabled: true });
    }
  });
});
