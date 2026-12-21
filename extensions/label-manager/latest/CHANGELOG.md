# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to a simple versioning system, increasing the number by one for each modification.

## [UNRELEASED]

## [59] - 2026-12-21

### Changed

- Labels refresh after undo and redo; the selected label remains open when it still exists.

## [52] - 2026-11-30

### Changed

- The label side panel shows the language first, before the text, when creating or editing a label.

### Fixed

- A label's instance number can no longer be changed to one already used by another label of the same language; a message explains why.

## [48] - 2026-11-19

### Changed

- Cleaning up a label language is faster on large projects.

## [47] - 2026-11-19

### Changed

- Labels and values, with the details of each label, load faster on large projects, and cleaning up a label language is faster.

## [46] - 2026-11-19

### Changed

- Labels and values open faster on large projects.

## [45] - 2026-11-19

### Changed

- Labels and values open and scroll quickly on large projects. Each group of rows now shows its bay, function and logical node in a row above it that stays in view while you scroll, which leaves more room for data and labels. The Hierarchy, Function and LNode filters moved to that header row. Tab moves from one value to the next.

## [44] - 2026-11-19

### Changed

- Removing the last label of an object, by deleting it or by cleaning up a language, now also removes the label metadata kept with it: its label IDs, their locked addresses and properties, and any data another tool stored there. Before anything is removed, a dialog lists what goes for each object; **Cancel** keeps the labels and their metadata.

## [42] - 2026-11-15

### Changed

- Labels and values open faster on large projects, and saving an edit no longer reloads the whole table.

## [41] - 2026-11-13

### Changed

- Labels and values open in a few seconds on large projects instead of several minutes.

### Fixed

- Labels/Values no longer stays empty when a logical node refers to a missing type.

## [37] - 2026-10-27

### Changed

- Label suggestions now match multiple search words, highlight matching text, and keep the keyboard-selected suggestion in view.

## [34] - 2026-10-13

### Fixed

- The label metadata panel now shows the correct set of predefined properties for every label type (Object, Acquisition, Local, HMI, Remote), matching the agreed mapping (source: `mapping_table_v2.xlsx`, September 9); previously several properties that should be visible were missing (e.g. Remote's Customer Name and the User Custom U/T fields) and some that should stay hidden were shown
- Remote labels no longer show the Technical Remark and Signal Type columns, which are not part of the agreed visible set

### Changed

- Dropdown options for signal types now use the agreed short codes (MM, SP, TA, TCD, TCS, TSD, TSS, Internal, Process) instead of the previous long descriptions
- The Grouping Level dropdown now offers P, PU, PUT, PU + PUT, PUB and PUT R
- List fields now start on a sensible default selection: voltage ranges default to "All", acquisition source to "Internal", local source to "External", remote type to "EMS" and grouping level to "PUT"
- "Alarm Temporisation" is now a plain free-text field without preset numeric suggestions

## [33] - 2026-10-06

### Added

- When editing the IEC 104 address of a Remote signal, the type (ti) is now proposed automatically from the data type: an empty type cell shows the derived value and it is filled in for you when you create the address by entering a casdu/ioa. You can still override it, and cells without a known mapping stay empty for manual entry
- The IEC 104 address table now warns when a casdu/ioa is already used by another signal carrying a different Remote label, so clashing telecontrol addresses are easy to spot. The warning is non-blocking, and reusing the same casdu/ioa for the same signal is not flagged

### Fixed

- Clicking a label pill while a column (e.g. Remote) is expanded now opens the label sidebar, and switches it to the clicked label when it is already open; previously the pill was unresponsive in the expanded detail view

## [32] - 2026-10-05

### Added

- Clean up label languages via a "Clean up languages" button: pick one label column or all label columns and the language to remove (NL or FR); those labels are removed in all rows, while English labels (and, for a single column, the other columns) stay untouched
- When the language cleanup removes the last label of a label instance, its label metadata (e.g. the IEC 104 address) is removed as well, unless it contains locked entries; the dialog warns how many label instances are affected

### Changed

- Deleting a single label now follows the same rule: the label metadata of an instance is removed with its last label, while other metadata on the same data attribute is kept

## [30] - 2026-09-29

### Changed

- Column filtering now uses SET's shared table component; existing filter behaviour is unchanged.

## [29] - 2026-09-22

### Added

- The IEC 104 address list export now includes a "General Information" tab (shown first) with the SCL header data (id, version, revision, tool ID, name structure, file type, UUID, base UUID) and the full revision history, so the file can be traced back to its source when shared with external partners

### Changed

- The "Sending Function" and "Receiving Function" columns in the IEC 104 address list export now show a full path, e.g. `TEMPLATE/TEMPLATE/TEMPLATE/CT_Fn/Current transformer` for the sending function and `Customer/Acme` (instead of `Customer (Acme)`) for the receiving function, so the substation an address belongs to is clear

### Fixed

- The exported .xlsx columns now actually use their configured widths (e.g. a wider "Sending Function" column); previously every column rendered at the same default width because the width setting was silently dropped when writing multiple sheets

## [28] - 2026-09-07

### Fixed

- Editing a value or property while a column filter is active now keeps the new value after the filter is removed; previously the table reverted to the old value (even though the change was saved) until the view was reopened

## [27] - 2026-09-02

### Fixed

- The "Printout IEC 104 Address list" button is now disabled until the label data has finished loading, so the export always reflects the loaded rows instead of producing an empty file when clicked too early

## [26] - 2026-09-01

### Added

- Export the project-wide IEC 104 address list to an Excel file via a "Printout IEC 104 Address list" button; each row lists the IEC 104 address (casdu, ioa, type), the 61850 data model path, the sending and receiving function, and the label information

## [25] - 2026-08-31

### Fixed

- Boolean label properties are now edited with a checkbox instead of a True/False dropdown; selecting a value now reliably persists and is displayed, where previously choosing "False" appeared to do nothing

## [24] - 2026-08-25

### Changed

- The alarm temporisation and remote technical remark fields now offer suggested values in a dropdown while still accepting free input (alarm temporisation as a number in seconds)
- Reduced the label metadata to the relevant properties; less-used fields are no longer shown (they remain in the catalog and can be re-enabled later)
- Updated the selectable dropdown values and their order for the signal type, voltage range and grouping level properties
- When a data point carries several label instances (e.g. Remote_1 and Remote_2), each instance now appears on its own row with its own IEC 104 address and properties, all individually editable - previously such data was shown as "Multiple instances" and could not be edited

### Fixed

- Show and edit label metadata that is stored directly under `Labels` (without a `Private` wrapper), as produced by external tools - previously such metadata stayed invisible

## [23] - 2026-08-17

### Changed

- Editing a multi-select list property now offers a search field to narrow options, plus full keyboard navigation, instead of a plain checkbox list.

## [22] - 2026-07-23

### Added

- Edit label metadata properties (text, True/False, single- and multi-select lists) directly in the expanded label view, saved straight to the SCL file
- Edit the IEC 104 address (casdu, ioa, type) inline in the Remote view
- Fill an empty property by clicking its "..." placeholder and entering a value to create it
- See at a glance whether each property is editable or locked (read-only)
- Show a small lock icon on an individual read-only value so it is clear why a single field is locked even when its column is editable
- See a padlock icon on every property column header: open when its values are editable, closed when they are all locked (read-only)
- Remove a leftover empty metadata element via a small "x" on the field
- Show or hide individual property columns in the expanded label view via a "Columns" menu

### Changed

- A property value that is not part of the configured catalog now shows an orange warning with an explanation and, when not locked, can be replaced with a catalog value - instead of a generic "Invalid value"
- Clearing a property's value removes the element from the SCL file to keep it compact
- Existing but empty metadata elements now appear as empty fields so they are no longer overlooked
- Single-select property dropdowns offer a "..." option to clear the current selection
- Property columns share a consistent baseline width and grow only when their content needs more room
- Properties stay read-only for data that has no label in the column yet; a "No label" hint explains to create a label first

## [21] - 2026-07-22

### Fixed

- Bugfix for wrong namespace of eLabelInfo:Address element

## [20] - 2026-07-20

### Added

- Reset a single column's filter directly from its header with a one-click reset button
- The hierarchy filter opens fully expanded so every level is visible without manual expansion
- Filter the value column to only rows that have a value and/or can have a value
- Pick a language (NL/FR/EN) in a label column's filter to show only that language's labels and hide rows without one

### Changed

- Typing in a column filter search now selects only the shown (matching) options; clearing the search restores the previous selection
- Optimized filter predicate to avoid per-row allocations on label columns

## [19] - 2026-07-09

### Added

- Expand any label column (Object, Acquisition, LED, Local, HMI, Remote) to view the predefined metadata properties for each data point
- See the IEC 104 address (casdu, ioa, type) next to the Remote label's properties
- Open the label metadata catalog from a "Catalog" button to review the predefined properties available per label id

## [18] - 2026-07-08

### Added

- Filter the table by the Hierarchy, Function, LNode and Data columns to quickly find specific data
- Filter the table by every label column (Object, Acquisition, LED, Local, HMI, Remote), including a "(No label)" option to find unlabelled data
- Search within a column's filter options to locate items of interest
- Select or deselect a whole branch of filter options at once via the tree checkboxes
- Select all or clear all of a popover's options with one click; Apply is the only action that changes the table
- Active filters are highlighted on the column header, and a row count above the table always shows how many rows are visible
- Remove all active filters at once next to the always-visible row count
- A clear message with a one-click reset appears when no rows match the active filters
- Filter popovers open with the search field focused and close with the Escape key
- The table shows a loading indicator while data is being read from the file

## [17] - 2026-06-26

### Fixed

- Switching between extensions no longer leaves a broken or stale view

## [16] - 2026-06-18

### Fixed

- Recently used labels modal doesn't show a missleading delete icon

## [15] - 2026-06-15

### Fixed

- Edit form Text field now shows autocomplete suggestions (same as create form)
- Create and edit sidepanel fields are now in consistent order: Text, Instance, Language
- Label `lang` attribute is now always saved as lowercase in the SCL file
- Changing language on an existing label auto-recalculates instance to prevent duplicate id+instance+language
- `local` column now displays existing labels in the table
- EX functional constraint values are now editable

## [14] - 2026-06-02

### Added

- Added delete possibility for labels in label manager table

## [13] - 2026-06-02

### Added

- Instance field in label sidepanel is now user-editable (positive integers only)
- Language change auto-recalculates instance to next free number if current instance is already taken by the new language

## [12] - 2026-06-02

### Fixed

- Value input coloring
- Enum type input text overlap fixed
- Read-only placeholder is now "--"

## [11] - 2026-05-28

### Added

- Added possibility to add new Labels through the label manager table

## [10] - 2026-05-21

### Added

- Value column now has different input types based on bType on the label manager table

## [9] - 2026-05-21

### Added

- Project oriented architecture migration

## [8] - 2026-05-21

### Added

- Value column has editable values in the label manager table

## [7] - 2026-05-21

### Added

- Sidepanel for editing Labels
- Language, instance, and text editing in label sidepanel with SCL persistence

## [6] - 2026-04-14

### Added

- Populated Labels section of the label manager table

## [5] - 2026-04-14

### Added

- Populated data section of the table

## [3] - 2026-04-01

### Changed

- Security update

## [2] - 2026-04-01

### Added

- Labels/Values Table
- Labels

## [1] - 2026-03-23

### Added

- New Extension
