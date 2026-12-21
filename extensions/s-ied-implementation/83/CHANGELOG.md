# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to a simple versioning system, increasing the number by one for each modification.

## [UNRELEASED]

## [82] - 2026-12-17

### Fixed

- Record uploaded IID files as IID, not ICD, when applying or re-applying an implementation.

## [80] - 2026-12-14

### Added

- Choose an ICD or IED for a Candidate in the Implementation view and open its data model for mapping.

## [78] - 2026-12-09

### Added

- View AllocationRoles, S-IEDs, and integrated IEDs together in the Candidates tab, and upload `.icd` or `.iid` files from the toolbar.

## [72] - 2026-11-25

### Fixed

- Apply links each SourceRef or ControlRef to the selected ExtRef or ExtCtrl even when another logical node has an identical reference.

## [71] - 2026-11-25

### Fixed

- Show the SourceRef match indicator for exact ExtRef matches before linking, after linking, and after unlinking.

## [70] - 2026-11-23

### Added

- Link one ExtRef to multiple SourceRefs with the same source and see the combined pending and applied link count in the Input table and ExtRef browser.

## [66] - 2026-11-19

### Changed

- Open an LNode with many inputs or outputs faster, and load the ICD reference candidates and allocation roles faster.

## [65] - 2026-11-19

### Changed

- Show the mapping coverage badges in the explorer sooner on large projects, and run auto-match faster.

## [64] - 2026-11-19

### Changed

- Respond faster after each edit on projects that have no implemented IED yet.

## [63] - 2026-11-19

### Fixed

- Allow mapping data objects used only by specified, unimplemented dataflows.

## [62] - 2026-11-19

### Changed

- When applying leaves a bus without any connected AP (an S-IED's endpoints replaced by the ICD's, for example), that bus is removed. The apply dialog names it first: **Remove bus and apply** goes ahead, **Back** returns to the dialog without applying.

## [61] - 2026-11-17

### Added

- View explanations of data model statuses in the status guide.

### Changed

- Preview remapped data objects and their contents before Apply, while retaining displaced implementation objects as New.
- Restrict DOS mappings to eligible top-level data objects; same-name matches with matching CDC remain fixed.

## [59] - 2026-11-13

### Changed

- The ICD tree opens in seconds on large projects instead of several minutes.

### Fixed

- After an ICD is applied, the network entries copied from it and the IED's own access point links refer to the project IED's access points and control blocks, no longer to the ICD's.

## [58] - 2026-11-13

### Fixed

- Show a visible scrollbar and reduce indentation in the LNode scope dropdown

## [57] - 2026-11-13

### Changed

- Faster loading of the Explorer, AllocationRole scope and LNode implementation status on large projects

### Fixed

- Selected marker in the LNode scope selector no longer overlaps option names, and long option lists show a scrollbar

## [56] - 2026-11-12

### Added

- Manually map inputs and outputs of implemented LNodes to references anywhere in the same IED, then save them with Apply

## [54] - 2026-11-11

### Added

- Implement unassigned LNodes from ICD files, choosing an IED name when no S-IED is assigned

### Changed

- Discard unapplied ICD mappings when switching project documents

## [53] - 2026-11-10

### Added

- Filter the LNode sidebar by allocation role, IED, or search text, with keyboard navigation and contextual empty-state guidance

### Changed

- Disable automatic LNode-to-LN matching; link LNodes manually, then their child elements are matched automatically
- Keep the sidebar focused on the implemented IED after Apply
- Show uploaded ICD filenames in mapping error messages

## [52] - 2026-11-09

### Fixed

- Loading several ICD files at once: a file that cannot be read is named in the IED section and no longer stops the other files from loading.

## [51] - 2026-11-04

### Changed

- Clarify that unlinking an implemented LNode is staged until Apply and can be reverted beforehand.

## [50] 2026-11-03

- Apply readiness checks finish faster by reusing unchanged results; Apply waits for checks and shows readiness failures

## [49] - 2026-11-03

### Changed

- Applied input and output bindings show the ExtRef and ExtCtrl address relative to the logical node (only the internal address when it sits in it).

## [48] - 2026-10-30

### Added

- Unlink implemented LNodes, review affected dataflows, and optionally relink or revert before applying changes
- Link unassigned LNodes to available LNs of existing project IEDs without importing an ICD

## [47] - 2026-10-28

### Added

- Map each ICD subnetwork and AccessPoint to a project `SubNetwork` in the Apply dialog, create a new `SubNetwork`, or skip it, and Apply copies the ICD `ConnectedAP` with its `GSE` and `SMV` content to the project file

## [45] - 2026-10-15

## [44] - 2026-10-15

### Changed

- An IED counts as a real device only when an ICD or IID file is among its source files, or when the open file is itself an ICD; any other IED is an S-IED whatever its manufacturer or name. An IED without source files that was shown as implemented before is now shown as an S-IED.

### Added

- Implemented LNodes show their saved data-object mappings from the project file as applied
- Remap a specification `DOS` of an implemented LNode to a `DO`/`DOI` of its project LN, and Apply saves the change to the project file
- Import specification values into the `DAI`s of an implemented LNode's project LN, and Apply writes them to the project file
- A `DOS` used by a dataflow stays locked and cannot be remapped

## [42] - 2026-10-13

### Added

- The LN Browser lists the LNs of the implementing IED for implemented LNodes
- Applied LNodes keep their implementation after reload: the specification view shows the implemented LN read-only, and Unlink is disabled for them

### Fixed

- Explorer `IED` badge appears only for LNodes that actually resolve to an implemented LN, not for a stale IED name
- The LN, child-element, and data-model browsers automatically turn off identity-constraint chips when they hide every candidate

## [41] - 2026-10-02

### Fixed

- Value import into data objects sharing a type now lands on the mapped data object only

## [40] - 2026-10-02

### Changed

- `DOS`/`SDS`/`DAS` bindings write the mapped name and `mappedLnUuid` together, only when the implementing data differs from the default
- Automatic `SDS`/`DAS` matches follow a manually remapped `DOS`/`SDS` to its new data object

## [39] - 2026-10-01

### Added

- Selected LNode shows its allocated IED name in the specification header, or `None` when unallocated
- Explorer shows an `IED` badge on LNodes implemented by a real IED

### Changed

- LNode names in the Explorer are no longer cut off by status badges
- All LNode status badges use a consistent neutral grey style

## [38] - 2026-09-21

### Fixed

- Implementation paths now show the containing IED and logical device for mapped LNodes

### Changed

- Data Model viewer no longer offers manual mapping actions for `SDS` or `DAS` rows; both remain automatic-only while `DOS` keeps manual mapping
- added Edit button next to Unlink for resolved LNodes, allows the User to modify the existing link without unlinking it
- Sidebar, IED, and element browser headers now share the same height for a more consistent layout

### Removed

- Redundant "Implementation" header bar above the data model view

## [37] - 2026-09-16

### Added

- Inputs and outputs that are still dataflow placeholders are marked with an icon
- Search ExtRef and ExtCtrl candidates by hierarchy path or internal address

### Changed

- Matching browsers stay open and highlight the element currently being mapped.
- ExtRef and ExtCtrl browsers now show candidates across the linked IED, rank the linked LN's references first, and display each candidate's owning path
- SourceRef matching now uses service information and shows the matching service evidence

### Removed

- Collapse button of the Implementation panel

## [36] - 2026-09-14

### Fixed

- Mapped implementation LNs now display their actual instance number.

## [35] - 2026-09-09

### Changed

- Data-model comparison now shows the Import marker whenever an implementation value exists, including type defaults
- Value imports can now use a specification type default when a `DAS` has no explicit `Val`

## [34] - 2026-09-09

### Changed

- Data-model comparison now shows omitted vendor `valImport` values as blocked with a red Import marker

## [33] - 2026-09-07

### Added

- Live progress bar : when applying changes, one can see the progress of the different tasks being played

## [32] - 2026-09-07

### Fixed

- Data Object matching now shows only implementation candidates with the same identifiable Common Data Class

## [31] - 2026-09-04

### Fixed

- Performance improvements on apply changes
- handling of namespaced attributes while taking over elements from another file

## [30] - 2026-09-03

### Changed

- Inputs that are handled inside the IED can no longer be mapped: the Resolve action is disabled and the Inputs table shows "No mapping allowed"
- Automatic matching no longer proposes an ExtRef for inputs that are handled inside the IED
- The explorer tree no longer counts inputs handled inside the IED as missing ExtRefs, so an LNode can reach a complete count

## [29] - 2026-09-03

### Added

- Load ICDs without Substation mappings and manually link their IED-side LNs or LN0s to specification LNodes

## [28] - 2026-08-31

### Added

- Eligible ICD data values can now be selected in the data-model comparison and imported when applying an IED implementation
- A selected value matched only against the vendor's data-model type (no `DAI` instance in the ICD) now creates the missing `DOI`/`SDI`/`DAI` chain on apply

## [27] - 2026-08-14

### Fixed

- Clicking "Edit Link" or "Resolve" now reopens the browser panel if it was previously dragged fully closed

### Changed

- Pending source and control reference matches now show their resolved vendor paths before you apply the link
- Data-model, Inputs and Outputs tables' "Unlink" button is now "Edit Link": it opens the ExtRef/ExtCtrl browser to change or unlink the mapping, instead of unlinking directly

### Removed

- Removed the "Status" column and its legend from the Inputs and Outputs tables

## [26] - 2026-08-12

### Added

- Data-model viewer now shows each data attribute's `valKind` with an explanation, including values inherited from the data type

## [25] - 2026-08-10

### Added

- Data-model comparison tree now shows a colored "Val" badge on any element that contains values in its subtree, summarizing the worst match status at a glance (shown regardless of collapsed/expanded state)

### Changed

- Data-model comparison table headers renamed from "Current"/"Incoming" to "Specification"/"Implementation" for clarity
- Element names in the data-model comparison tree now use a consistent grey text color instead of varying by element kind

## [24] - 2026-08-07

### Fixed

- Data-model comparison table now shows the project values for a data attribute, comparing it with the vendor's implemented value or the type default

## [23] - 2026-08-06

### Added

- Integrating an IED now records which ICD it came from (file name, uuid, version/revision) and the SCL version, revision and release of that ICD, so the project retains source provenance. Re-integrating the same ICD updates that entry, while a different ICD is kept as an additional entry in the import history

## [22] - 2026-07-28

### Changed

- Integrated vendor IEDs now keep the replaced S-IED name during apply, adding stable letter suffixes when one S-IED is split across multiple IEDs

## [21] - 2026-07-28

### Changed

- Sidebar now shows matching candidates as a grouped, expandable tree instead of separate cards, making it easier to scan many candidates
- Sidebar panel can be resized by dragging its edge
- Sidebar stays open after linking, so you can keep browsing without reopening it
- Sidebar now shows the "ICD Data Model" matching hint when matching uses LNode attributes (fallback when no LNodeSpecNaming is present)

### Fixed

- Mapping a data object to a vendor IED now only records where it's implemented (`mappedDoName`/`mappedDaName`) when the vendor names it differently than the specification; when the name matches, nothing extra is written. Re-applying to an already-mapped project also cleans up any leftover mapping info from before this fix

## [20] - 2026-07-23

### Fixed

- Mapping an LNode to a vendor IED now keeps the specification type on the LNode instead of overwriting it with the vendor type, so the specification type stays available to compare against the implemented IED type

## [19] - 2026-07-23

### Fixed

- Applying changes now keeps vendor-specific fields on the IED (e.g. Siemens identifiers and flags) instead of dropping them
- AccessPoints that only reference another server via ServerAt are no longer auto-connected during apply
- LN0s are now taken into the project when implementing an S-IED

## [18] - 2026-07-17

### Changed

- Sidebar and ICD tree now keep your expand/collapse state during live refreshes and reopen fully when switching S-IED context
- Sidebar LNode status badges are spaced for clearer readability

### Fixed

- LNode mapping now resolves vendor identity correctly so Data Model bindings apply to the correct vendor LN

## [17] - 2026-06-30

### Added

#### Implementation view (Data Model / Inputs / Outputs)

- New Implementation view: spec vs ICD side-by-side header, with 3 tabs — Data Model, Inputs, Outputs
- Data Model tab shows a flat, filterable path table (e.g. `Pos.stVal`) merging spec and IED columns
- Each Data Model row shows a single status badge with icon and text — Matched, New, Missing, Differs, Pending, or Applied

#### Sidebar & Explorer

- Selecting an S-IED is only a view filter for the explorer and Data Model
- Explorer tree: LNode is the deepest selectable element
- After apply, the sidebar filter switches to the newly integrated vendor IED, and the sidebar, explorer, and Data Model update live without a page reload

#### ICD loading & matching

- ICD loading with automatic LNode matching: matching runs across every S-IED placeholder at once
- Manual matches take precedence and are never overwritten by automatic ones
- Removing an ICD clears all its associated matches
- ICD LN browser opens as a push sidebar (never overlays the table)

#### Mapping session

- Session-wide mapping: switch between S-IEDs while mapping without losing matches — the plan persists for the whole session
- The plan bar and Data Model rows show which elements are already applied versus still pending, derived from the saved project so it survives reload and re-uploading the same ICD

#### Apply (vendor take-over)

- Apply bar shows a live plan summary (matched LNodes, data model, inputs/outputs, ICD count) with a one-click take-over
- Apply takes over every mapped S-IED in a single action: writes every binding, connects the AccessPoints to the default subnetwork, and removes each touched S-IED placeholder — even for a partial mapping; still-unmapped LNodes are reset to unallocated and tracked via their AllocationRole
- The vendor IED is matched on its full device identity (name, manufacturer, type, config version), so re-applying only writes the newly-matched elements and never reuses an unrelated device that shares a name
- Apply is disabled once every matched element is already written, showing "Nothing new to apply"

#### Apply confirmation

- The apply confirmation shows a session total plus expandable per-S-IED details
- After applying, the dialog stays open with a summary of integrated IEDs and bound elements, and reports any matched elements it could not bind instead of silently skipping them

## [16] - 2026-06-08

### Fixed

- Explorer now shows full structure when no S-IED is selected
- `Not assigned` filter now correctly shows only LNodes with no `iedName`

## [15] - 2026-06-05

### Added

- ICD loading: add, browse, and remove multiple ICD files per session
- ICD tree explorer dialog: full unfiltered SCL tree view per loaded ICD
- ICD count and expand/collapse in IED panel header

### Fixed

- Layout: "Validate mapping" button always visible (was cut off when ICD drawer expanded)

## [14] - 2026-06-05

### Fixed

- Filter reset filter is now working as expected

## [12] - 2026-05-21

### Added

- Comparison panels

## [11] - 2026-05-21

### Added

- Project oriented architecture migration

## [10] - 2026-05-04

### Changed

- Rework of the sidebar : S-IED selection and explorer tree

## [9] - 2026-04-01

### Changed

- Security update

## [8] - 2025-12-12

### Added

- Include Changelog in build output

## [7] - 2025-12-05

### Added

- remove s-ied `ConnectedAP` on ied implementation
- copy over `Private` elements

## [6] - 2025-12-02

### Changed

- UI and file io package update

## [4] - 2025-11-26

### Added

- Attach cloned IED from the ICD file to the default subnetwork

## [3] - 2025-11-20

### Added

- Apply mapping between selected S-IED and imported ICD
  - write new IED to current working file
  - remove S-IED

## [2] - 2025-11-12

### Added

- Validating mapping between selected S-IED and imported ICD

## [1] - 2025-10-31

### Added

- S-IED selection from sidebar (assumption based on Manufacturer === `S-IED`)
- LNode selection from sidebar
- Import ICD
