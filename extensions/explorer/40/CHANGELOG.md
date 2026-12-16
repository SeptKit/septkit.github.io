# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to a simple versioning system, increasing the number by one for each modification.

## [UNRELEASED]

## [38] - 2026-12-08

### Changed

- The Explorer remains available as the fallback sidebar for editors without a dedicated sidebar.

## [29] - 2026-11-20

### Added

- Search the outline by element name; matches show with their parent path and the matched text is highlighted.
- Expand or collapse the whole outline with one button.

### Changed

- The outline no longer reloads when you edit inside an IED or the data types, so those edits settle sooner on large projects.

### Fixed

- Explorer search and expand/collapse remain responsive when an SCL document contains many elements.

## [24] - 2026-11-13

### Changed

- The outline of a large document opens in a few seconds instead of several minutes.

## [20] - 2026-10-27

### Changed

- The Explorer outline refreshes automatically when an element is created or removed in Structure View; the refresh button is removed

### Added

- Selecting an element in the Explorer highlights and zooms to it in Structure View; "Show details" in Structure View selects the element in the Explorer and expands its parents

## [19] - 2026-10-22

### Added

- Refresh button in the Explorer reloads the document outline, showing elements added in Structure View

## [18] - 2026-10-14

### Changed

- A source or control reference in the document outline is titled by its name among the signals of its LNode (`Trip`, `Trip(1).general`)

## [16] - 2026-07-17

### Changed

- Document outline now preserves expand/collapse state while browsing nodes

## [15] - 2026-07-05

### Removed

- Project tree panel moved to the shell's primary sidebar (now always visible, independent of the active extension)

## [14] - 2026-06-26

### Fixed

- Switching between extensions no longer leaves a broken or stale view

## [13] - 2026-06-17

### Changed

- Hide IED elements

## [11] - 2026-05-19

### Added

- Project tree panel: browse, switch, and expand projects directly in the explorer sidebar
- Document list within active project showing file type icons and active document highlight

## [10] - 2026-05-07

### Fixed

- Fix crash when expanding Function nodes containing LNodes without prefix or lnInst attributes

### Changed

- Chevron click now only toggles expand/collapse; label/icon click now only selects the node

## [9] - 2026-04-01

### Changed

- Security update

## [8] - 2026-03-13

### Fixed

- Labels for specific elements, e.g. LNode, LN, LDevice

## [6] - 2025-02-26

### Added

- Name attribute to tree
- UI improvements

## [5] - 2025-12-12

### Added

- Include Changelog in build output

## [4] - 2025-12-02

### Changed

- UI and file io package update

## [2] - 2025-11-25

### Added

- Icon
- defaultActive property

## [1] - 2025-10-20

### Added

- Reka ui tree component
