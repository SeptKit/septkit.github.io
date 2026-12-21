# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to a simple versioning system, increasing the number by one for each modification.

## [UNRELEASED]

## [38] - 2026-12-21

### Changed

- Dataflow Matrix refreshes after undo and redo while retaining valid filters and cell selections.

## [36] - 2026-12-17

### Added

- Specification mode shows each dataflow's implementation state (Spec + Impl or Spec only) and supervision state, with the same legends and filters as implementation mode.
- Dataflow details show the implementation state in both modes; Spec + Impl dataflows show the same ExtRef, control block and supervision details in both modes.

### Changed

- Implementation mode shows only dataflows wired by ExtRefs; specified-only dataflows appear in specification mode only.
- The implementation-state filter offers only the states of the current mode.
- Specification mode uses the same cell layout as implementation mode.

## [33] - 2026-12-09

### Added

- Implementation mode shows LN0s as senders and receivers.
- Cells with dataflows received in another LN than the one implementing the specified receiver are highlighted in orange; a legend entry explains the highlight.
- Dataflow details of such a dataflow name the LN holding the ExtRef and the LNode hosting the linked SourceRef.

### Changed

- Implementation mode places each implemented dataflow from the LN its ExtRef references to the LN holding the ExtRef.
- Dataflow details show the ExtRef's intAddr, or "no intAddr", instead of its UUID; hover the ExtRef to see the UUID.
- The matrix corner reads "Receiving" instead of "Subscribing".

## [31] - 2026-12-02

### Added

- Sender and receiver functions filters show where each function sits (Substation, VoltageLevel, Bay, equipment, ...), so same-named functions in different Bays can be filtered separately.
- Search the sender and receiver filters; Show all, Hide all, Expand all, Collapse all and checkboxes apply only to the search results.
- LNode details show the function name and its path.

### Changed

- Sender and receiver filter counters count only the options that directly contain LNodes.
- Long names in the sender and receiver filters are shown in full; scroll sideways in deep trees.

## [24] - 2026-11-19

### Changed

- The matrix of a large project opens and scrolls smoothly: only the visible part of the grid is drawn.
- LNodes without dataflows are hidden when the matrix opens; "Only exchanging" shows them all again.
- Long LNode names are shortened in the matrix headers; hover a name to see it in full.
- Selecting a cell out of view brings it into view.
- Move through the matrix with the arrow keys and press Enter or Space to open a cell; screen readers announce its row and column.

## [22] - 2026-11-18

### Added

- Synchronize the sender and receiver filters

## [20] - 2026-11-17

### Added

- Filter senders and receivers independently, in both specification and implementation mode
- Swap the sender and receiver filters with one click

## [18] - 2026-11-13

### Changed

- The matrix opens in under a second on large projects instead of several minutes.

## [15] - 2026-11-05

### Added

- Show supervision state for implemented GOOSE and SMV dataflows
- Enable filtering by supervision states

## [13] - 2026-10-31

### Added

- Filter the implementation matrix by IED/LDevice hierarchy
- Filter the implementation matrix by implementation state

## [9] - 2026-09-23

### Fixed

- Implementation dataflows now map ExtRefs under LN0 to the correct LN in the matrix table

## [8] - 2026-09-22

### Changed

- Order of dataflows in sidebar details

## [7] - 2026-09-21

### Added

- Select an implementation matrix cell to inspect physical LN, ExtRef, control block, dataset, and specification details

## [6] - 2026-09-18

### Added

- Implementation mode of the dataflow matrix: showing dataflows between real LNs with dataflow type and implementation state counts

## [5] - 2026-09-09

### Added

- Filter the specification matrix by service type
- Filter the specification matrix by Function/SubFunction hierarchy

### Fixed

- Selected matrix cell now scrolls into view when it is outside the visible area

## [4] - 2026-09-07

### Added

- Toggle to only show exchanging LNodes (hide LNodes that send or receive no dataflows)

## [3] - 2026-09-03

### Added

- Click a populated matrix cell to see the specified dataflows between the two LNodes in a details sidebar

## [2] - 2026-09-02

### Added

- Dataflow Matrix View for specified Dataflows between LNodes

## [1] - 2026-09-01

### Added

- Initialize new Dataflow Matrix Extension
