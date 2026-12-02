const stagingHosts = new Set(["web-dev.noshanks.golf"]);
const formEndpoint = stagingHosts.has(window.location.hostname)
  ? "https://x3yeiepzhk.execute-api.us-east-1.amazonaws.com/contact"
  : "https://xamg41zjy0.execute-api.us-east-1.amazonaws.com/contact";

window.NO_SHANKS_CONFIG = Object.freeze({
  appUrl: "https://app.noshanks.golf",
  loginUrl: "https://app.noshanks.golf",
  formEndpoint,
  instagramUrl: "",
  linkedinUrl: "",
  previewForms: false
});
