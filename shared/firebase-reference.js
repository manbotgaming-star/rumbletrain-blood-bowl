// ======================================================
// RUMBLETRAIN BLOOD BOWL - FIREBASE REFERENCE DATA
// GitHub: shared/firebase-reference.js
// ======================================================

// ------------------------------------------------------
// Firebase Imports
// ------------------------------------------------------
import { db } from "./firebase-config.js";
import { collection, getDocsFromServer } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// ------------------------------------------------------
// Reference Data Cache
// ------------------------------------------------------
let referenceCache = null, referencePromise = null;

// ------------------------------------------------------
// Read Firestore Collection
// ------------------------------------------------------
async function readCollection_(name) {
  const snapshot = await getDocsFromServer(collection(db, name));
  return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
}

// ------------------------------------------------------
// Load and Validate Reference Data
// ------------------------------------------------------
async function fetchReferenceData_() {
  const [rosterRules, basePositions] = await Promise.all([
    readCollection_("rosterRules"),
    readCollection_("basePositions")
  ]);

  if (!rosterRules.length || !basePositions.length) throw new Error("Firebase reference data is incomplete.");

  const rosterIds = new Set(rosterRules.map(r => r.id));
  const positionKeys = new Set();

  basePositions.forEach(p => {
    if (!rosterIds.has(p.rosterId)) throw new Error("Unknown roster: " + p.rosterId);
    if (!p.positionKey || positionKeys.has(p.positionKey)) throw new Error("Invalid or duplicate position: " + p.positionKey);
    positionKeys.add(p.positionKey);
  });

  const represented = new Set(basePositions.map(p => p.rosterId));
  rosterRules.forEach(r => { if (!represented.has(r.id)) throw new Error("Roster has no positions: " + r.id); });

  rosterRules.sort((a, b) => a.roster.localeCompare(b.roster));
  basePositions.sort((a, b) => a.sortOrder - b.sortOrder);

  console.info("[RumbleTrain Firebase] Reference data loaded:", { rosters: rosterRules.length, positions: basePositions.length });

  return { rosterRules, basePositions };
}

// ------------------------------------------------------
// Load Reference Data - Reuse During Page Session
// ------------------------------------------------------
export async function loadFirebaseReference() {
  if (referenceCache) return referenceCache;
  if (referencePromise) return referencePromise;

  referencePromise = fetchReferenceData_()
    .then(data => { referenceCache = data; return data; })
    .finally(() => { referencePromise = null; });

  return referencePromise;
}

// ------------------------------------------------------
// Retrieve Rules for a Specific Roster
// ------------------------------------------------------
export async function getFirebaseRosterRules(roster) {
  const data = await loadFirebaseReference();
  const name = String(roster).trim().toLowerCase();
  return data.rosterRules.find(r => r.id === name || r.roster.toLowerCase() === name) || null;
}

// ------------------------------------------------------
// Retrieve Positions for a Specific Roster
// ------------------------------------------------------
export async function getFirebaseBasePositions(roster) {
  const data = await loadFirebaseReference();
  const name = String(roster).trim().toLowerCase();
  return data.basePositions.filter(p => p.rosterId === name || p.roster.toLowerCase() === name);
}
