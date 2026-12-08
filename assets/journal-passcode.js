(() => {
  const form = document.getElementById("passcode-form");
  const field = document.getElementById("journal-passcode");
  const error = document.getElementById("passcode-error");
  const content = document.getElementById("journal-content");
  const gate = document.getElementById("passcode-screen");
  const header = document.getElementById("gate-header");
  const key = "surrey-journal-unlocked";
  const passcode = form.dataset.passcode;

  function unlock() {
    gate.hidden = true;
    header.hidden = true;
    content.hidden = false;
  }

  try {
    if (sessionStorage.getItem(key) === passcode) unlock();
  } catch {
    // The form still works when browser storage is unavailable.
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (field.value !== passcode) {
      error.hidden = false;
      error.textContent = "Incorrect passcode. Try again.";
      field.setAttribute("aria-invalid", "true");
      field.select();
      return;
    }

    try {
      sessionStorage.setItem(key, passcode);
    } catch {
      // Unlock this page even when the session cannot be remembered.
    }
    field.value = "";
    unlock();
    const heading = content.querySelector("h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus();
    }
  });
})();
