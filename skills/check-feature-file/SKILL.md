---
name: check-feature-file
description: Check a Figma feature file against the feature-design conventions in docs/feature-designs.md and report, in plain language, where it differs - pages without a ticket key, screens that are pasted images, detached or old-library components, instances behind the published library, content that overflows its frame, whether the design system library is added, and, where Jira can be read, tickets whose Design field does not link back. Read-only; the report informs, it does not gate. Use when a designer or engineer wants to know whether a feature file follows the conventions.
---

# Check a feature file

Reads a feature file and reports how it compares with [`docs/feature-designs.md`](../../docs/feature-designs.md): its drafted conventions and the pilot's proposals. Read that page first; the report refers to it.

The person running this is usually a designer. Write the report in plain language: pages and frames by the names they see in Figma, no code, no JSON, no node ids.

> Prerequisites: the Figma MCP server is connected and signed in (`whoami`), and the `figma-use` skill is loaded before any `use_figma` call. If Figma is not connected, ask the person to sign in through `/mcp`.

## Rules

- **Read only.** Never write to Figma or to Jira. Every script below only reads. Do not import components or styles into the file: importing can change it.
- **A report, not a gate.** Say what differs and how to fix it. The people on the feature decide what to do.
- **Name the source.** For each finding, say which convention or proposal it is about, and whether that item is a convention (drafted from what the designers do) or a proposal from the pilot.

## 1. Get the file

Ask for the feature file's link. The file key is in the link after `/design/`; on a branch, use the key after `/branch/`.

## 2. Read the library

The library's file key is in `figma/library.json`. List its pages, then run this script once per page with `use_figma`, in parallel, setting `PAGE_ID`. Join the results into one map from key to fingerprint. A set whose status is not `CURRENT` has changes that are not published yet; leave it out of the map, and say so in the report.

```js
// Read-only. Fingerprints each component set and standalone component on one library page.
const PAGE_ID = '<page id>';
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i += 1) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(16); };
const r = x => Math.round(x * 100) / 100;
const paint = f => (f.type === 'SOLID' ? [r(f.color.r), r(f.color.g), r(f.color.b), r(f.opacity === undefined ? 1 : f.opacity)] : f.type);
const fingerprint = set => hash(JSON.stringify((set.type === 'COMPONENT_SET' ? set.children : [set]).map(v => [v, ...v.findAll()].map(n => [
  n.type, n.name, r(n.width), r(n.height),
  Array.isArray(n.fills) ? n.fills.map(paint) : 0,
  Array.isArray(n.strokes) ? n.strokes.map(paint) : 0,
  typeof n.cornerRadius === 'number' ? n.cornerRadius : 0,
  n.paddingTop || 0, n.paddingRight || 0, n.paddingBottom || 0, n.paddingLeft || 0, n.itemSpacing || 0,
]))));
const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const out = {};
for (const n of page.findAllWithCriteria({ types: ['COMPONENT_SET', 'COMPONENT'] })) {
  if (n.type === 'COMPONENT' && n.parent && n.parent.type === 'COMPONENT_SET') continue;
  out[n.key] = { name: n.name, fingerprint: fingerprint(n), status: await n.getPublishStatusAsync() };
}
return out;
```

## 3. Read the feature file

Run this once on the feature file. It lists the pages and the libraries the file has added. The design system library is added when "Tidepool Web - DESIGN SYSTEM" is in `libraries`. It only shows libraries that have variables, which the design system library does.

```js
// Read-only.
const collections = await figma.teamLibrary.getAvailableLibraryVariableCollectionsAsync();
return {
  pages: figma.root.children.map(p => ({ id: p.id, name: p.name })),
  libraries: [...new Set(collections.map(c => c.libraryName))],
};
```

Then run this script once per page, in parallel, with `PAGE_ID` set and `LIBRARY` set to the map from step 2 (`{ "<key>": "<fingerprint>", … }`).

```js
// Read-only. Checks one page of a feature file against docs/feature-designs.md.
// Each list is capped at 25 entries; `count` gives the full number.
const PAGE_ID = '<page id>';
const LIBRARY = { /* key: fingerprint, from the library */ };
const TICKET = /\b[A-Z][A-Z0-9]+-\d+\b/;
const CAP = 25;
const cap = list => ({ count: list.length, items: list.slice(0, CAP) });
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i += 1) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(16); };
const r = x => Math.round(x * 100) / 100;
const paint = f => (f.type === 'SOLID' ? [r(f.color.r), r(f.color.g), r(f.color.b), r(f.opacity === undefined ? 1 : f.opacity)] : f.type);
const fingerprint = set => hash(JSON.stringify((set.type === 'COMPONENT_SET' ? set.children : [set]).map(v => [v, ...v.findAll()].map(n => [
  n.type, n.name, r(n.width), r(n.height),
  Array.isArray(n.fills) ? n.fills.map(paint) : 0,
  Array.isArray(n.strokes) ? n.strokes.map(paint) : 0,
  typeof n.cornerRadius === 'number' ? n.cornerRadius : 0,
  n.paddingTop || 0, n.paddingRight || 0, n.paddingBottom || 0, n.paddingLeft || 0, n.itemSpacing || 0,
]))));
const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);

// The screen a finding belongs to: the ancestor that sits on the page or in a top-level section.
const screenOf = node => {
  let n = node;
  while (n.parent && n.parent.type !== 'PAGE' && !(n.parent.type === 'SECTION' && n.parent.parent.type === 'PAGE')) n = n.parent;
  return n;
};
const topFrame = node => screenOf(node).name;
const insideInstance = node => {
  for (let n = node.parent; n && n.type !== 'PAGE'; n = n.parent) if (n.type === 'INSTANCE') return true;
  return false;
};
const hasImage = node => Array.isArray(node.fills) && node.fills.some(f => f.type === 'IMAGE' && f.visible !== false);

const sections = page.children.filter(n => n.type === 'SECTION');
const tops = [...page.children.filter(n => n.type !== 'SECTION'), ...sections.flatMap(s => s.children)];

// Screens that are an image: an image fill on the screen itself, or an image layer covering half of it or more.
const images = tops.filter(top => hasImage(top) || ('findAllWithCriteria' in top
  && top.findAllWithCriteria({ types: ['RECTANGLE', 'FRAME'] })
    .some(n => hasImage(n) && n.width * n.height >= 0.5 * top.width * top.height)))
  .map(top => top.name);

// Detached frames inside a screen. A detached frame that is itself on the page, such as a sticky note, is left out.
const detached = page.findAllWithCriteria({ types: ['FRAME'] })
  .filter(n => n.detachedInfo && screenOf(n) !== n)
  .map(n => `${topFrame(n)} › ${n.name}`);

const instances = page.findAllWithCriteria({ types: ['INSTANCE'] });
const library = {}; const otherLibrary = {}; const local = {}; const outdated = {}; const missing = [];
const tally = (bucket, name) => { bucket[name] = (bucket[name] || 0) + 1; };
const seen = new Map();
const libraryNames = new Set();
for (const instance of instances) {
  const main = await instance.getMainComponentAsync();
  if (!main) { missing.push(`${topFrame(instance)} › ${instance.name}`); continue; }
  let info = seen.get(main.id);
  if (!info) {
    const set = main.parent && main.parent.type === 'COMPONENT_SET' ? main.parent : main;
    info = { name: set.name, remote: main.remote, ours: set.key in LIBRARY };
    if (info.ours) info.behind = fingerprint(set) !== LIBRARY[set.key];
    seen.set(main.id, info);
  }
  if (!info.remote) tally(local, info.name);
  else if (info.ours) {
    tally(library, info.name);
    libraryNames.add(info.name.toLowerCase());
    if (info.behind) tally(outdated, info.name);
  } else tally(otherLibrary, info.name);
}

// Plain frames or groups named like a library component: drawn copies standing in for it.
const standIns = page.findAllWithCriteria({ types: ['FRAME', 'GROUP'] })
  .filter(n => libraryNames.has(n.name.toLowerCase()) && !insideInstance(n) && !n.detachedInfo)
  .map(n => `${topFrame(n)} › ${n.name}`);

// Auto-layout frames whose visible content reaches into their padding, and instances cut off by a
// frame that clips them: both appear when a fixed-height frame or slot holds content that grew.
const overflow = [];
for (const frame of page.findAllWithCriteria({ types: ['FRAME', 'INSTANCE', 'COMPONENT'] })) {
  if (!frame.visible || frame.layoutMode === 'NONE' || !('children' in frame)) continue;
  const kids = frame.children.filter(c => c.visible && c.layoutPositioning !== 'ABSOLUTE');
  if (!kids.length) continue;
  const bottom = Math.max(...kids.map(c => c.y + c.height));
  const right = Math.max(...kids.map(c => c.x + c.width));
  if (bottom > frame.height - frame.paddingBottom + 0.5 || right > frame.width - frame.paddingRight + 0.5) {
    overflow.push(`${topFrame(frame)} › ${frame.name}: content needs ${Math.round(bottom)} high, has ${Math.round(frame.height - frame.paddingBottom)}`);
  }
}
for (const instance of instances) {
  const parent = instance.parent;
  if (!instance.visible || !parent || parent.type === 'PAGE' || !('clipsContent' in parent) || !parent.clipsContent) continue;
  if (instance.y + instance.height > parent.height + 0.5 || instance.x + instance.width > parent.width + 0.5) {
    overflow.push(`${topFrame(instance)} › ${instance.name}: cut off by ${parent.name}`);
  }
}

const names = [page.name, ...sections.map(s => s.name), ...tops.map(t => t.name)].join(' ');
return {
  page: page.name,
  ticket: (page.name.match(TICKET) || [null])[0],
  sections: sections.map(s => ({ name: s.name, ticket: (s.name.match(TICKET) || [null])[0], screens: s.children.length })),
  screens: tops.length,
  widths: { 1440: names.includes('1440'), 375: names.includes('375') },
  devReady: [...sections, ...tops].filter(n => n.devStatus && n.devStatus.type === 'READY_FOR_DEV').map(n => n.name),
  images: cap(images),
  detached: cap(detached),
  standIns: cap(standIns),
  instances: { library, otherLibrary, local, outdated, missing: cap(missing) },
  overflow: cap(overflow),
};
```

A page with nothing on it, or only separators (`----`), needs no report.

## 4. Read the tickets

Collect the ticket keys in the page and section names. If you can read Jira (a Jira tool is connected), read each ticket and check that its Design field links to this file: the field is filled by Figma for Jira and, at Tidepool, is `customfield_10281`. A link to this file has its file key in the URL. If you cannot read Jira, or the field is not returned, say the check was skipped and why. Never write to Jira.

## 5. Report

Write the report page by page. For each page, say first whether it follows the conventions, then list what differs, each with where it is (page › screen), which item of `docs/feature-designs.md` it concerns, and what would fix it:

- **No ticket key** (convention 2): a page with designs but no ticket key in its name or its sections' names. A cover page, a separator or an archive page is fine without one; say so rather than listing it.
- **Ticket not linked back** (convention 3): a ticket whose Design field does not link to this file.
- **Only one width** (convention 4): a ticket's page with no 1440 or no 375 screens.
- **Screens that are images** (proposal P1): screens that are a pasted screenshot or image. They should be rebuilt from library components.
- **Detached copies** (P1): frames detached from a component. Replace them with an instance and set its properties.
- **Components from another library or drawn by hand** (P1): instances from a library other than the design system's, components made in this file, and plain layers named like a library component. Swap them for the design system's component.
- **Behind the published library** (P1): components whose copy in this file is older than the library. Two ways to update them: in Figma, accept the library update (the "Updates available" prompt in the Assets panel, or the library's update review), which updates every instance; or ask an engineer to swap the instances to the current component by script.
- **Library not added** (P1): the design system library is not in the file's libraries. Only a person can add it: in Figma, open the Assets panel, then Libraries, and add "Tidepool Web - DESIGN SYSTEM".
- **Sections and names** (P2): a ticket's page without a section per width, and screens whose names match no story when the component has stories.
- **Not marked ready** (P3): list the sections marked "Ready for dev", or say none are.
- **Content that does not fit** (P4): frames whose content runs into their padding, and components cut off by the frame around them. Usually a frame or slot is set to a fixed height and the content grew; set it to hug its content.

End with a short summary: what follows the conventions, and the few things most worth fixing. Do not change anything, and do not offer to fix the file yourself.
