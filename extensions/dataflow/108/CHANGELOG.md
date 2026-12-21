# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to a simple versioning system, increasing the number by one for each modification.

## [UNRELEASED]

## [108] - 2026-12-21

### Changed

- Dataflow lists and endpoint choices now reflect undo and redo changes to the open document.

## [106] - 2026-12-15

### Added

- Select LN classes from the NSD files loaded in the Library as Preferred LNode of placeholders, together with their data objects and data attributes

### Fixed

- List each LN class only once in the Preferred LNode selection of placeholders, and offer the data objects and data attributes of all LNodeTypes of that class

## [104] - 2026-12-11

### Added

- Select IED LNs and LN0s that are not mapped to a specification LNode in the implementation view, and create implemented dataflows between them, including LN0 as subscriber

## [95] - 2026-11-20

### Added

- Search the Preferred LNode in the placeholder forms by typing

## [93] - 2026-11-17

### Added

- Swap the selected source and subscriber LNodes to inspect dataflows in the opposite direction

## [91] - 2026-11-16

### Added

- Search the LNode selectors by LNode/LN label or parent path: the Function hierarchy in the specification view, the IED/LDevice in the implementation view

## [88] - 2026-11-10

### Changed

- The process scope's name search now matches the name of the LNode's immediate parent element instead of its owning Function or SubFunction; the label reads "Parent name"

## [87] - 2026-11-10

### Changed

- Placeholder badge shows the cardinality of its process resource: 1, n or the maximum, with room for 3-digit values; maximums above 999 show 999+

## [85] - 2026-11-09

### Added

- Search the process scope by the name of the function an LNode belongs to: equals, starts with, ends with or contains

### Changed

- Saving a placeholder is blocked while the process scope search is invalid
- The XPath tab of the process scope shows the computed XPath read-only
- A process scope matching no LNode allows no resolution; the disabled Resolve button shows "Selector cannot be resolved"

## [84] - 2026-11-06

### Added

- Limit how often a placeholder can be resolved: once for cardinality `1..1`, up to Max for `1..n`. Saving a dataflow that resolves a placeholder at its limit is refused

## [83] - 2026-11-06

### Added

- Resolve a dataflow placeholder only to LNodes matching the selector of its ProcessResource

### Changed

- Saving a cardinality-backed dataflow placeholder no longer writes candidate Resources into its ProcessResource; existing ones are left untouched and ignored

## [82] - 2026-11-05

### Added

- Select multiple data attributes when creating or editing a dataflow group

### Changed

- The input instance of a new dataflow group skips instances where a selected data attribute, quality or timestamp is already used, so no data attribute is used twice on the same input instance
- Saving a dataflow or control dataflow on an input or output instance already in use is rejected instead of moving to another instance

### Fixed

- Editing a dataflow group with several data attributes shows and keeps all of them

## [81] - 2026-11-05

### Changed

- Update icon used for indicating supervision

## [80] - 2026-11-03

### Changed

- Implementing a dataflow writes the ExtRef address relative to the subscribing logical node (only the internal address when the ExtRef sits in it).
- Placeholders show the process resource by its name only.

## [79] - 2026-11-03

### Added

- List the LNodes matching the process scope of a cardinality-backed dataflow placeholder as candidate Resources of its ProcessResource

## [78] - 2026-11-03

### Added

- Choose the process scope (Bay, Voltage Level or Substation) of cardinality-backed dataflow placeholders

## [76] - 2026-10-28

### Changed

- Update default smpRate value for SampledValueControl

## [75] - 2026-10-15

### Added

- Set optional cardinality on dataflow placeholders and manage their linked ProcessResources automatically
- Set an optional `max` on `1..n` placeholder ProcessResources
- Show the bound ProcessResource and its other usages when editing a placeholder

### Changed

- Dataflow placeholders no longer allow manual ProcessResource selection; cardinality creates a ProcessResource named PR1, PR2, ... with selector and description

## [73] - 2026-10-14

### Changed

- The process resource of a placeholder or a dataflow is shown by its own name, no longer by its path from the substation

## [71] - 2026-09-23

### Added

- Choose AccessPoint for GSE or SMV creation during dataflow implementation with option to reuse existing or create new communication

## [69] - 2026-09-09

### Fixed

- Exclude existing ExtRefs with a serviceType that does not match the selected dataflow and show their description when choosing an ExtRef
- Increase `confRev` of the control block when a signal is unimplemented and its FCDA is removed from the DataSet

## [68] - 2026-09-07

### Added

- Edit an existing dataflow placeholder

## [67] - 2026-08-28

### Fixed

- UI display problem for Control Dataflows when window is zoomed out
- Do not create empty LNodeInputs/LNodeOutputs elements after cancelling dataflow (placeholder) creation

## [66] - 2026-08-11

### Fixed

- Save buttons in dialogs are disabled while a save is in progress to prevent multiple save requests

## [65] - 2026-08-11

### Fixed

- Dataflow dialogs no longer occasionally reset to empty right after being reopened

## [63] - 2026-08-03

### Fixed

- Do not show "Supervised" indicator for dataflow lines when dataflow specification view is active
- Also show "Supervised" indicator for dataflow group lines, when all dataflow lines in the group are supervised

## [62] - 2026-07-31

### Fixed

- Remove "..." when dataflow group only contains 1 dataflow line

### Changed

- Rename "Monitoring" to "Supervision"

### Added

- Show an indicator on supervised dataflow lines and a matching "Supervised" entry in the legend

## [61] - 2026-07-31

### Fixed

- Do not create duplicate DOS elements in LNodes when creating dataflows and placeholders

## [60] - 2026-07-29

### Fixed

- Make select inputs in Dataflow implementation form wider
- Do not remove supervision when there is still a subscribing dataflow for the Control Block
- Preselect "Create new" option for ExtRef during dataflow implementation if no existing ExtRef is available

## [59] - 2026-07-28

### Changed

- Remove context menu and use icon action buttons instead for dataflow (group) actions: Implement, Unimplement, Show Details, Delete

## [58] - 2026-07-24

### Added

- Create Dataflows and Dataflow placeholders of type "Internal" (only between LNodes of the same IED). Internal dataflows cannot be implemented.

## [57] - 2026-07-23

### Added

- Delete manually created implemented Dataflows without specification in the Dataflow Implementation View
- Delete supervision when a supervised dataflow is unimplemented or deleted
- Show monitoring details (supervising LGOS/LSVS path and Val) for implemented GOOSE/SMV dataflows

## [55] - 2026-07-07

### Added

- Possibility to manually create implemented Dataflows without specification in the Dataflow Implementation View
- Display manually created implemented Dataflows without specification (ExtRefs without SourceRef) in the Dataflow Implementation View

## [54] - 2026-06-02

### Changed

- Warning Badge in Dataflow implementation view now shows whether an LNode is mapped to an S-IED or not mapped at all

## [53] - 2026-06-02

### Added

- Delete implemented dataflows
- Delete placeholders

## [52] - 2026-06-30

### Added

- Dataflow Implementation View shows the mapped LNs instead of LNodes from the specification, if the LNode is mapped to a real IED

### Fixed

- Switching between extensions no longer leaves a broken or stale view
- Delete Inputs element container when last ExtRef is removed
- Consider "instMag.f" in correct FCDA ordering for SMV dataflows

## [51] - 2026-06-16

### Added

- Delete specified dataflows

## [50] - 2026-06-12

### Changed

- Delete ExtRef on Dataflow unimplementation, when it came from SET

### Fixed

- Do not set pLN, pDO, pDA, pServT when creating ExtRefs for dataflow implementation
- Handle ExtRefs that can lie within LN0 elements too

## [49] - 2026-06-05

### Added

- Show ExtRef's location and properties for implemented dataflows
- Highlight the matching FCDA in the DataSet list for an implemented dataflow

## [48] - 2026-06-03

### Changed

- Restrict SMV dataflows to sending LNodes of class TCTR or TVTR for dataflow creation, placeholder creation and placeholderresolution
- SMV ControlBlock matching logic now follows the default rule: 1 SMV control block + dataset per CT/VT core per function (LDevice)

## [47] - 2026-06-03

### Fixed

- ExtRef validation during dataflow implementation

## [46] - 2026-06-03

### Fixed

- After a Dataflow has been created, a placeholder has been resolved or a Dataflow has been implemented, show its details in the sidebar

## [45] - 2026-06-01

### Added

- Possibility to choose between selecting existing ControlBlock or automatically creating new ControlBlock during dataflow implementation
- Preselect ControlBlock mode by default rules: preselect matching ControlBlock option if existing, otherwise preselect new ControlBlock option
- Automatically extending ControlBlock with IEDName (GOOSE) or ClientLN (Report) element for the subscribing IED (if not already existing) when manually selecting an existing ControlBlock

## [44] - 2026-05-29

### Changed

- Remove sidebar tab system, as only "Details" are currently used

## [43] - 2026-05-27

### Added

- Prevent resolving a control dataflow placeholder if the controller LNode is not of type IHMI or ITCI

## [42] - 2026-05-21

### Added

- Project oriented architecture migration

## [41] - 2026-05-20

### Added

- Detailed group-line badge

## [40] - 2026-05-19

### Added

- "Create new ExtRef" option during dataflow implementation

## [39] - 2026-05-19

### Fixed

- Showing correct sidebar details while selecting dataflow lines within group and collapsing dataflow line group

## [38] - 2026-05-15

### Added

- Support "Poll" dataflow type

## [37] - 2026-05-12

### Added

- Support dataflow specification including SDO/BDA data model

## [36] - 2026-05-11

### Added

- Unimplement option for implemented dataflows

## [35] - 2026-05-07

### Added

- Possibility to manually select existing ExtRef during dataflow implementation

## [34] - 2026-04-22

### Fixed

- a crash when iedName="None" which is valid for being unmapped ied

## [34] - 2026-04-01

### Changed

- Security update

## [33] - 2026-03-24

### Changed

- Only offer controllable DOs as options for control dataflow creation

## [32] - 2026-03-24

### Added

- Resolve Control Dataflow placeholders on both LNode sides

## [31] - 2026-03-23

### Fixed

- SMV FCDA ordering now according to standard

## [30] - 2026-03-23

### Fixed

- Replace all whitespaces in Control Block and DataSet names with underscores

## [29] - 2026-02-17

### Added

- Dataflow groups for dataflows where dataflowType, sourceDataObject, input, instance are the same

## [28] - 2026-02-11

### Fixed

- Find LN record of LNodes for dataflow implementation

## [27] - 2026-01-30

### Added

- Resolve regular placeholders on receiving LNode side (no type "Control")
- Create placeholders on controller LNode side for dataflow type "Control"
- Create placeholders on controlled LNode side for dataflow type "Control"

### Changed

- Set process resource path for "resourceName" attribute in dataflow placeholders (SubscriberLNode & SourceRef)

## [26] - 2025-12-16

### Added

- Include Changelog in build output

## [25] - 2025-12-12

### Changed

- Choose from existing ProcessResources when creating source or destination placeholders

## [24] - 2025-12-02

### Changed

- Fix extRefAddr path when LNode prefix is missing
- Show full path to LNode in select options

## [23] - 2025-12-02

### Changed

- UI and file io package update

## [21] - 2025-11-24

### Fixed

- LN and path labels for not implemented dataflows in popup
- Remove whitespaces from LN and path labels consistently
- Typos for "ConfRev"
- Fix counter logic for "confRev"
- Show path to LNode in dataflow overview and provide function name in LNode select options

## [20] - 2025-11-20

### Added

- Differentiate between dataflow specification and implementation view
- Indicate whether dataflow is already implemented, not yet implemented or not possible to implement
- Details in sidebar for implemented dataflows
- Show dataflow implementation details in popup

## [19] - 2025-11-12

### Added

- Check source fulfillment of placeholders
- Create connection from existing source placeholder
- Possibility to implement dataflow for GOOSE, SMV and Reporting
- Dataflow implementation includes creation of Control Blocks, DataSets, FCDAs and Communication elements

### Changed

- Add `q` and `t` `LNodeDataRef` if they are included. [#663](https://github.com/SeptKit/set/issues/663)

## [18] - 2025-10-17

### Added

- Handle additional cases for Application references for dataflows
- Bugfix: Do not create Private and LNodeInputs element twice

## [17] - 2025-10-17

### Added

- Create SignalRole, LNodeInputRef, LNodeOutputRef and LNodeDataRef elements when dataflows are created for LNodes that are part of an Application

## [16] - 2025-10-16

### Changed

- support fileio v2.0.4

## [15] - 2025-10-15

### Added

- Consistently create DOS/DAS for dataflows if not existing
- Show DOS and DAS description in sidebar details
- Add DO select dropdown with options from DataTypeTemplates to left LNode placeholder creation form

### Changed

- Small fixes
- Change radio button default to "New Input/Output" in dataflow (placeholder) creation forms
- New input/output values after dataflow (placeholder) creation are available in dropdowns without page refresh
- Provide DA from DataTypeTemplates as select options in left LNode placeholder creation form

## [14] - 2025-10-10

### Added

- Create LNodeInputs/LNodeOutputs and Private Element for dataflow (placeholder) creation if not existing
- Do not create DOS element if it already exists in controlled LNode for "control" dataflow creation
- Exclude "q" and "t" options for data attribute select inputs
- Show (controlled) connection details in sidebar on click
- Show process resource in sidebar for LNode source placeholders

## [13] - 2025-10-09

### Added

- Allow user to choose between existing inputs/outputs or create new ones during dataflow (placeholder) creation
- Calculate inputInst and outputInst
- Show description for DOs and DAs in the dropdowns during dataflow creation
- Disable creation of "Internal" dataflow
- Fix: Refresh of page not required anymore after creation of dataflow (placeholders)
- Set LNode path for SourceRef and ControlRef to support backwards compatibility and older SCL versions

## [12] - 2025-09-26

### Changed

- Migration to fileio 2.0.0 to consume the one table structure

## [8] - 2025-09-12

### Changed

- Add a test setup file to load the css via vitest

## [7] - 2025-09-10

### Added

- Extension load unified for development and production environment

## [6] - 2025-09-04

### Changed

- Move shell entrypoint script to root

## [5] - 2025-09-04

### Changed

- Removal of the css injected vite plugin, in favor of a simple script.
- Extension entrypoint points to the source to be able to use `pnpm dev`
