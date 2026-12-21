# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to a simple versioning system, increasing the number by one for each modification.

## [UNRELEASED]

## [30] - 2026-12-21

### Changed

- Network and Communication views refresh after undo and redo while retaining valid selections.

## [25] - 2026-12-02

### Added

- In Bulk edit, differing values show "Keep current": they stay unchanged until you remove the chip to clear the field on all selected access points, or type a new value.
- Bulk edit can clear the IP, Subnet mask and Gateway of all selected access points at once.
- Before applying a bulk edit, a dot marks each table cell that will change; hover it to see the old and the new value. A changed field also shows what it changes from.
- The Apply button of Bulk edit names the number of access points, e.g. "Apply to 4 access points".

### Changed

- Bulk edit no longer blocks emptied fields; they clear the value instead.
- The IP field in Bulk edit can only be kept or cleared; IP addresses are still set per access point in the table.

## [21] - 2026-11-25

### Added

- Select several access points with checkboxes and change their SubNetwork, Subnet mask and Gateway in one step with **Bulk edit**. IP addresses stay per access point and are edited in the table.
- While bulk edit is open, only the selected access points are shown and the table is locked until you apply or cancel.
- Values shared by all selected access points are pre-filled; differing values leave the field empty and stay untouched.
- Invalid addresses, e.g. outside the subnet, and emptied fields are flagged and block applying.

## [17] - 2026-11-19

### Changed

- Moving or unassigning the last connected AP of a bus now also removes that bus, since it would be left empty. A dialog names the bus first; **Cancel** keeps the connected AP where it was.

## [16] - 2026-11-17

### Added

- Edit MAC-Address, APPID, VLAN-ID, Priority and (for GSE) MinTime and MaxTime directly in the GSE/SMV table; changes are saved to the SCL communication settings.
- Add a missing value with "..." or remove an empty one with the inline clear button.
- Malformed values are flagged with a warning without blocking editing.
- An info icon in the editable column headers explains that these values are calculated automatically and not expected to be changed by hand.

### Changed

- Missing values in the GSE/SMV table are shown as a highlighted "..." to add instead of a highlighted dash.

## [15] - 2026-11-16

### Added

- New GSE/SMV table; switch between "Network" and "GSE/SMV" with the toggle above the table (Network is shown first).
- The GSE/SMV table shows one read-only row per GSE and SMV with Kind, IED, AccessPoint, SubNetwork, cbName, ldInst, appID / smvID, MAC-Address, APPID, VLAN-ID, Priority, MinTime, MaxTime, Subscribers and Status.
- Status shows ok, warning or error; hover it to see the reasons (e.g. missing MAC-Address, no subscribers, subscriber in another SubNetwork).
- Filter and sort every column of the GSE/SMV table; filters work like in the Network table.

### Changed

- The extension is now called "Communication" (formerly "Network").

## [12] - 2026-11-10

### Added

- New VLANs column in the network table showing the VLAN IDs used by each ConnectedAP's GSE and SMV; filter rows by VLAN ID.
- Click a GSE or SMV name to see its addressing (MAC address, APPID, VLAN ID, priority, MinTime, MaxTime); missing values are highlighted.
- "Calculate missing addressing" fills in the missing values of all GSE and SMV of a ConnectedAP; existing values are never changed.
- Calculated values follow the same rules as implementing a dataflow: the next free MAC address and APPID in the document (GSE: 01-0C-CD-01-00-00 to 01-0C-CD-01-01-FF and APPID 0001 to 3FFF; SMV: 01-0C-CD-04-00-00 to 01-0C-CD-04-01-FF and APPID 4000 to 7FFF).
- Other calculated defaults: VLAN ID 000, priority 4 for GSE and 7 for SMV, and for GSE a MinTime of 5 ms and a MaxTime of 10000 ms.

## [9] - 2026-10-26

### Added

- Edit a ConnectedAP's IP address, subnet mask and gateway directly in the network table; changes are saved to the SCL communication settings.
- Clear an IP, subnet mask or gateway value with the inline clear button to remove it entirely.
- Invalid IPv4 entries are flagged with a warning without blocking editing.

## [6] - 2026-10-01

### Changed

- Internal: redeployed on Dexie 4.4.6 (no functional change).

## [5] - 2026-09-28

### Changed

- The communication network table now matches the Labels/Values table styling (framed, with grid lines).
- Column filtering and sorting now use SET's shared table component; existing behaviour is unchanged.

## [4] - 2026-09-17

### Added

- AccessPoints that aren't connected to any SubNetwork now show up as rows in the network table, labeled "Unassigned" with an info icon explaining what that means.
- Assign an unassigned AccessPoint to a SubNetwork directly from the SubNetwork dropdown; no IP, subnet mask, gateway or redundancy protocol is set until configured separately.
- Unassign an AccessPoint from its SubNetwork via the dropdown; blocked while it still has GSE or SMV control blocks.
- A sort button on each sortable column header (SubNetwork, IED, AP, IP, subnet mask, gateway, redProt): click once to sort ascending, again for descending, a third time to go back to the table's normal order.

### Changed

- The combined "ConnectedAP" column is now two columns, "IED" and "AP", each filterable on its own.
- Assigning, reassigning, or unassigning an AccessPoint no longer re-sorts the whole table; the row you changed stays in place and only its SubNetwork value updates. The table is sorted (by SubNetwork, then IED, then AP) only when it's first loaded.

## [3] - 2026-09-15

### Added

- GSE and SMV columns in the table, listing the `cbName` of each control-block mapping under a ConnectedAP (one per line). Each control block name is its own filter option; a row matches when the filter selection includes any of its GSE/SMV names.

### Changed

- Deleting a SubNetwork that still has connected APs now reassigns those ConnectedAPs to another existing SubNetwork - chosen in the confirmation dialog - instead of deleting them, so IEDs stay connected to the network.
- Deletion is blocked when no other SubNetwork exists to reassign the connected APs to.

### Fixed

- A column filter's search box now narrows the selection to exactly the options shown, deselecting the rest; clearing the search restores the selection from before the search instead of leaving every option selected.

## [2] - 2026-09-10

### Added

- Manage SubNetworks directly from the network table: each row's SubNetwork column is a dropdown listing all SubNetworks with inline edit and delete actions plus an "Add SubNetwork" entry.
- Create a SubNetwork (unique name and a required type of `8-MMS`, `8-XMPP` or custom text) and edit its name, type and description via a dialog.
- Reassign a connected access point to another SubNetwork by selecting it from the row dropdown; the ConnectedAP is moved with its full address configuration.
- Delete a SubNetwork; when it still contains connected APs, a confirmation dialog offers to delete those ConnectedAP connections along with the SubNetwork.

## [1] - 2026-09-07

### Added

- Read-only communication network table: one row per connected access point showing subnetwork, connected AP (IED / access point), IP address, subnet mask, gateway and redundancy protocol, listed in document order.
- Per-column filters that combine with AND, matching the Label Manager filtering experience, including an `(empty)` option to isolate rows with blank values.
