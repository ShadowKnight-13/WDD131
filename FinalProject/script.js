// Local storage key and the rank order used throughout the roster.
const STORAGE_KEY = "nemesis-forge-prototype-v1";
const tiers = ["Leader", "Inner Circle", "Commander", "Specialist"];

// Source material for randomly generated adversaries and factions.
const catalogs = {
  names: ["Veyra the Pale", "Mordren Ashhand", "Ilyra Nightbloom", "Rook Silverbone", "Astra Dusk", "Krail of the Hollow", "Sable Ren", "Orsik Blackwake"],
  roles: ["Spymaster", "Siege Master", "Inquisitor", "Emissary", "Beast Handler", "Warlock", "Captain", "Scout Commander"],
  strengths: ["Tactical patience", "A flawless memory", "Commanding presence", "Forbidden arcane knowledge", "Political connections", "Frightening endurance"],
  weaknesses: ["Paralyzing pride", "Distrust of magic", "Compulsive need for control", "A shameful family tie", "Dependence on an artifact", "Mercy toward children"],
  goals: ["Restore a fallen city", "Overthrow the false ruler", "Open the gate beneath the mountain", "Protect the last of their people", "Return a stolen relic", "Control the flow of information"],
  secrets: ["Has considered defecting", "Carries a coin from every defeated opponent", "Keeps plans hidden in music notation", "Knows a secret entrance into the capital", "Is protecting a missing ally", "Believes an old prophecy names them"],
  dangers: ["Low", "Moderate", "High", "Severe", "Legendary"],
  factions: [
    { name: "The Ashen Choir", motto: "From ruin, we rise." },
    { name: "The Gilded Veil", motto: "Order wears a golden mask." },
    { name: "The Hollow Crown", motto: "A throne is only an empty promise." },
    { name: "The Ninth Bell", motto: "What we mark, the world remembers." }
  ]
};

// Starter content restored when no valid saved state is available.
const demoState = {
  faction: { name: "The Ashen Choir", motto: "From ruin, we rise." },
  selectedId: "demo-veyra",
  members: [
    {
      id: "demo-veyra",
      name: "Veyra the Pale",
      role: "Lieutenant",
      tier: "Leader",
      status: "Active",
      danger: "Severe",
      goal: "Restore the fallen city and crown the Choir's chosen prophet.",
      strength: "Tactical patience and commanding presence.",
      weakness: "Pride and dependence on an ancient artifact.",
      secret: "She will surrender rather than risk the lives of her soldiers."
    },
    {
      id: "demo-ilyra",
      name: "Ilyra Nightbloom",
      role: "Spymaster",
      tier: "Inner Circle",
      status: "Missing",
      danger: "High",
      goal: "Control every flow of information into the capital.",
      strength: "Masterful deception and a flawless memory.",
      weakness: "Cannot resist a worthy secret.",
      secret: "She still serves a hidden patron from a rival faction."
    },
    {
      id: "demo-mordren",
      name: "Mordren Ashhand",
      role: "Siege Master",
      tier: "Commander",
      status: "Active",
      danger: "High",
      goal: "Build a weapon capable of breaching the capital's sealed gate.",
      strength: "Knowledge of stone and precise engineering.",
      weakness: "An old injury slows his right arm.",
      secret: "He owns complete maps of every major city wall in the region."
    }
  ]
};

// Current application state is loaded once and then kept in memory.
let state = loadState();
let toastTimer;

// Cache the frequently updated UI and form elements.
const roster = document.querySelector("#roster");
const detail = document.querySelector("#member-detail");
const memberDialog = document.querySelector("#member-dialog");
const factionDialog = document.querySelector("#faction-dialog");
const memberForm = document.querySelector("#member-form");
const factionForm = document.querySelector("#faction-form");

// Clone demo data so edits never mutate the original starter state.
function cloneDemo() {
  return JSON.parse(JSON.stringify(demoState));
}

// Recover from missing, malformed, or inaccessible browser storage.
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return cloneDemo();
    const parsed = JSON.parse(saved);
    if (!parsed.faction || !Array.isArray(parsed.members)) throw new Error("Invalid data");
    return parsed;
  } catch (error) {
    console.error("Could not load Nemesis Forge data.", error);
    return cloneDemo();
  }
}

// Persist state after an edit and report storage failures to the user.
function saveState(message) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (message) showToast(message);
  } catch (error) {
    console.error("Could not save Nemesis Forge data.", error);
    showToast("Changes could not be saved in this browser.");
  }
}

// Generate an identifier that is unique enough for local browser records.
function uid() {
  return `member-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

// Select one random item from an array.
function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// Sanitize user-entered values before inserting them into HTML templates.
function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Build one complete adversary while avoiding recent name duplicates.
function createRandomMember(tier = pick(tiers)) {
  const existingNames = new Set(state.members.map(member => member.name));
  let name = pick(catalogs.names);
  for (let attempt = 0; attempt < 6 && existingNames.has(name); attempt += 1) {
    name = pick(catalogs.names);
  }

  return {
    id: uid(),
    name,
    role: pick(catalogs.roles),
    tier,
    status: "Active",
    danger: pick(catalogs.dangers),
    goal: `${pick(catalogs.goals)}.`,
    strength: `${pick(catalogs.strengths)}.`,
    weakness: `${pick(catalogs.weaknesses)}.`,
    secret: `${pick(catalogs.secrets)}.`
  };
}

// Refresh the faction summary and all state-dependent page regions.
function render() {
  if (!state.members.some(member => member.id === state.selectedId)) {
    state.selectedId = state.members[0]?.id ?? null;
  }

  document.querySelector("#faction-name").textContent = state.faction.name;
  document.querySelector("#faction-motto").textContent = `“${state.faction.motto || "No motto recorded"}”`;
  document.querySelector("#member-count").textContent = state.members.length;
  document.querySelector("#active-count").textContent = state.members.filter(member => member.status === "Active").length;

  const dangerScores = { Low: 1, Moderate: 2, High: 3, Severe: 4, Legendary: 5 };
  const dangerAverage = state.members.length
    ? Math.round(state.members.reduce((total, member) => total + dangerScores[member.danger], 0) / state.members.length)
    : 0;
  document.querySelector("#danger-count").textContent = ["-", "Low", "Moderate", "High", "Severe", "Legendary"][dangerAverage];

  renderRoster();
  renderDetail();
}

// Group the filtered members into the four command tiers.
function renderRoster() {
  const status = document.querySelector("#status-filter").value;
  const visibleMembers = state.members.filter(member => !status || member.status === status);

  roster.innerHTML = visibleMembers.length
    ? tiers.map((tier, index) => {
        const members = visibleMembers.filter(member => member.tier === tier);
        return `
          <section class="tier">
            <div class="tier-heading">
              <span class="tier-number">${String(index + 1).padStart(2, "0")}</span>
              <h3>${tier}</h3>
            </div>
            <div class="tier-members">
              ${members.length ? members.map(member => `
                <button class="member-card ${member.id === state.selectedId ? "selected" : ""}" type="button" data-member-id="${member.id}" aria-pressed="${member.id === state.selectedId}">
                  <span class="status ${member.status === "Defeated" ? "status-defeated" : ""}">${escapeHtml(member.status)}</span>
                  <h3>${escapeHtml(member.name)}</h3>
                  <p>${escapeHtml(member.role)} · ${escapeHtml(member.danger)} danger</p>
                </button>
              `).join("") : `<p class="empty-state">No members in this rank.</p>`}
            </div>
          </section>
        `;
      }).join("")
    : `<p class="empty-state">No adversaries match this status.</p>`;
}

// Display the fields and actions for the currently selected member.
function renderDetail() {
  const member = state.members.find(item => item.id === state.selectedId);
  if (!member) {
    detail.innerHTML = `
      <p class="eyebrow">Selected adversary</p>
      <h2>No one selected</h2>
      <p>Generate an adversary or add one manually to begin the roster.</p>
    `;
    return;
  }

  const fields = [
    ["Motivation", member.goal],
    ["Strength", member.strength],
    ["Weakness", member.weakness],
    ["Secret", member.secret]
  ];

  detail.innerHTML = `
    <p class="eyebrow">Selected adversary</p>
    <span class="status ${member.status === "Defeated" ? "status-defeated" : ""}">${escapeHtml(member.status)}</span>
    <h2>${escapeHtml(member.name)}</h2>
    <p class="detail-role">${escapeHtml(member.role)} · ${escapeHtml(member.tier)} · ${escapeHtml(member.danger)} danger</p>
    <dl class="detail-list">
      ${fields.map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value || "Not recorded")}</dd></div>`).join("")}
    </dl>
    <div class="detail-actions">
      <button class="button button-quiet" type="button" data-edit-member>Edit</button>
      <button class="button danger-button" type="button" data-delete-member>Delete</button>
    </div>
  `;
}

// Populate the shared member form for either create or edit mode.
function openMemberDialog(member = null) {
  memberForm.reset();
  document.querySelector("#member-dialog-title").textContent = member ? "Edit adversary" : "Add adversary";
  document.querySelector("#member-id").value = member?.id ?? "";
  document.querySelector("#member-name").value = member?.name ?? "";
  document.querySelector("#member-role").value = member?.role ?? "";
  document.querySelector("#member-tier").value = member?.tier ?? "Specialist";
  document.querySelector("#member-status").value = member?.status ?? "Active";
  document.querySelector("#member-danger").value = member?.danger ?? "Moderate";
  document.querySelector("#member-goal").value = member?.goal ?? "";
  document.querySelector("#member-strength").value = member?.strength ?? "";
  document.querySelector("#member-weakness").value = member?.weakness ?? "";
  document.querySelector("#member-secret").value = member?.secret ?? "";
  memberDialog.showModal();
  document.querySelector("#member-name").focus();
}

// Read, validate, and save the member form submission.
function saveMember(event) {
  event.preventDefault();
  const id = document.querySelector("#member-id").value || uid();
  const member = {
    id,
    name: document.querySelector("#member-name").value.trim(),
    role: document.querySelector("#member-role").value.trim(),
    tier: document.querySelector("#member-tier").value,
    status: document.querySelector("#member-status").value,
    danger: document.querySelector("#member-danger").value,
    goal: document.querySelector("#member-goal").value.trim(),
    strength: document.querySelector("#member-strength").value.trim(),
    weakness: document.querySelector("#member-weakness").value.trim(),
    secret: document.querySelector("#member-secret").value.trim()
  };
  const index = state.members.findIndex(item => item.id === id);
  if (index >= 0) {
    state.members[index] = member;
  } else {
    state.members.push(member);
  }
  state.selectedId = id;
  memberDialog.close();
  saveState(`${member.name} saved.`);
  render();
}

// Replace the current faction and roster with newly generated content.
function generateFaction() {
  if (!window.confirm("Generate a new faction and replace the current roster?")) return;
  const faction = pick(catalogs.factions);
  state = {
    faction: { ...faction },
    members: [createRandomMember("Leader"), createRandomMember("Inner Circle"), createRandomMember("Commander"), createRandomMember("Specialist")],
    selectedId: null
  };
  state.selectedId = state.members[0].id;
  document.querySelector("#status-filter").value = "";
  saveState(`${state.faction.name} forged.`);
  render();
}

// Populate and open the faction editing dialog.
function editFaction() {
  document.querySelector("#faction-name-input").value = state.faction.name;
  document.querySelector("#faction-motto-input").value = state.faction.motto;
  factionDialog.showModal();
}

// Remove the selected member after confirming the destructive action.
function deleteSelectedMember() {
  const member = state.members.find(item => item.id === state.selectedId);
  if (!member || !window.confirm(`Remove ${member.name} from the roster?`)) return;
  state.members = state.members.filter(item => item.id !== member.id);
  state.selectedId = state.members[0]?.id ?? null;
  saveState(`${member.name} removed.`);
  render();
}

// Show short-lived status feedback near the corner of the page.
function showToast(message) {
  const toast = document.querySelector("#toast");
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

// Delegate member selection through the roster container.
roster.addEventListener("click", event => {
  const card = event.target.closest("[data-member-id]");
  if (!card) return;
  state.selectedId = card.dataset.memberId;
  saveState();
  render();
});

// Handle edit and delete actions in the selected-member panel.
detail.addEventListener("click", event => {
  if (event.target.closest("[data-edit-member]")) {
    openMemberDialog(state.members.find(member => member.id === state.selectedId));
  }
  if (event.target.closest("[data-delete-member]")) deleteSelectedMember();
});

// Wire the page-level faction and roster actions.
document.querySelector("#generate-member").addEventListener("click", () => {
  const member = createRandomMember();
  state.members.push(member);
  state.selectedId = member.id;
  document.querySelector("#status-filter").value = "";
  saveState(`${member.name} joined the faction.`);
  render();
});

document.querySelector("#generate-faction").addEventListener("click", generateFaction);
document.querySelector("#add-member").addEventListener("click", () => openMemberDialog());
document.querySelector("#edit-faction").addEventListener("click", editFaction);
document.querySelector("#status-filter").addEventListener("change", renderRoster);
memberForm.addEventListener("submit", saveMember);

// Save changes from the faction editing dialog.
factionForm.addEventListener("submit", event => {
  event.preventDefault();
  state.faction = {
    name: document.querySelector("#faction-name-input").value.trim(),
    motto: document.querySelector("#faction-motto-input").value.trim()
  };
  factionDialog.close();
  saveState("Faction updated.");
  render();
});

// Restore the sample faction after explicit confirmation.
document.querySelector("#reset-demo").addEventListener("click", () => {
  if (!window.confirm("Restore the prototype demo and discard these changes?")) return;
  state = cloneDemo();
  document.querySelector("#status-filter").value = "";
  saveState("Demo restored.");
  render();
});

// Close dialogs from their cancel and close buttons.
document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => document.querySelector(`#${button.dataset.close}`).close());
});

// Allow clicking a dialog's backdrop to close it.
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});

// Draw the initial state after all event handlers are registered.
render();
