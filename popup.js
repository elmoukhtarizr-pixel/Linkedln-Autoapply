const draft = document.getElementById("draft");
const status = document.getElementById("status");
const say = (message) => { status.textContent = message; };

document.getElementById("copy").addEventListener("click", async () => {
  const text = draft.value.trim();
  if (!text) return say("Add a draft first.");
  try {
    await navigator.clipboard.writeText(text);
    say("Copied. Review it once more before publishing on LinkedIn.");
  } catch {
    say("Copy failed. Select the text and copy it manually.");
  }
});

document.getElementById("save").addEventListener("click", () => {
  chrome.storage.local.set({ savedDraft: draft.value }, () => say("Draft saved on this device."));
});

document.getElementById("restore").addEventListener("click", () => {
  chrome.storage.local.get("savedDraft", ({ savedDraft }) => {
    draft.value = savedDraft || "";
    say(savedDraft ? "Saved draft loaded." : "No saved draft found.");
  });
});

document.getElementById("clear").addEventListener("click", () => {
  draft.value = "";
  say("Editor cleared. Your saved draft is unchanged.");
});

chrome.storage.local.get("savedDraft", ({ savedDraft }) => {
  if (savedDraft) draft.value = savedDraft;
});