# LinkedIn Career Assistant

A lightweight Chrome extension for preparing and organizing LinkedIn content.

## Current features
- Local draft editor in the extension popup.
- Save and restore one draft using Chrome local storage.
- Copy a prepared draft for manual review and publishing.
- Quick links to LinkedIn Feed, Profile and Jobs.

## Safety and scope
This version deliberately does **not** automate LinkedIn actions. It does not log in, read session cookies, scrape pages, auto-like, comment, message, edit profile fields, publish posts, or submit job applications.

The previous AutoApply implementation could click the Submit application button without a human review. That behavior has been disabled and removed from the extension's active manifest.

## Install for local testing
1. Download or clone this branch.
2. Open `chrome://extensions` in Chrome.
3. Enable Developer mode.
4. Choose **Load unpacked** and select the project folder.
5. Open the extension and test saving, restoring and copying a draft.

## Next development steps
- Add a structured profile-improvement checklist.
- Add a content calendar and post history stored locally.
- Add optional AI drafting through a supported, authorized API integration.
- Consider official LinkedIn API capabilities only where the account and application have the required approved permissions.

No credentials, cookies, access tokens or verification codes should be entered into this extension.
