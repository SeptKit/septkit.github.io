# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to a simple versioning system, increasing the number by one for each modification.

## [Unreleased]

## [156] - 2026-12-21

### Changed

- An IED copied in the IED Browser is that view's: the Structure shows no chip for it and Esc there leaves it copied.
- A Function or Application you paste can be renamed in the review: select it and type its name. A name already taken where it lands is numbered on apply, and the review says so under the field.
- When pasting a copy, the inputs and controls of the copy that name logical nodes outside it start dropped (the input stays, connected to nothing); terminals and function references still start kept. Each choice stays changeable in the Match step.

## [154] - 2026-12-17

### Changed

- Instantiate and Update with an SSD or SCD file that holds several substations now refuse it, name them and change nothing: a substation template holds one, with TEMPLATE at its top. Before, the first one read was placed and the others ignored without a word. A file with one named substation places it whole. A file with several bays or voltage levels under its TEMPLATE levels is refused the same way for now: placing them together comes with the next engine update.

## [153] - 2026-12-16

### Changed

- Instantiate and Update with a function or application template file that holds several functions or applications now refuse it and name them, and change nothing. Before, the first one was taken and the others ignored without a word. Split the file, one function per file. A file holding only an equipment function is told as not handled yet.

## [152] - 2026-12-16

### Added

- The page address now names the selected element (any element shown in Structure), so reloading the page or opening a shared link selects, highlights and shows that element again; a link to an element that no longer exists shows a "Link Not Opened" message and selects nothing.

## [150] - 2026-12-10

### Changed

- Update now changes only the template instances at or under the element you start from: a Substation, Voltage Level or Bay updates the instances it holds, a Function or SubFunction the instance it belongs to. Other instances of the template stay as they are.
- When the element you start from holds no instance of the template, or is not one, the review says so and changes nothing. Use Instantiate to place the template there.
- Update > Project started below the level the template describes, for example from a Bay of a Voltage Level template, updates only what the template puts under that element, not the level itself. To update the level, start from it.

### Added

- An Application has Update > Application: it updates that Application and the Functions it composes from a newer ASD.

## [149] - 2026-12-10

### Changed

- The notes of an element are kept together in its one text, so a file with several notes on one element stays valid. Older files are converted the first time you add, edit, resolve or remove a note on that element; opening a file changes nothing.

## [148] - 2026-12-09

### Added

- AllocationRole, Function and SubFunction cards show two status icons at their right edge: the LNode implementation level (None, Partial, Full) and the implementation type (S-IED, Real IED, Mixed, Not assigned to (S-)IED). Hover an icon to read it; the level names how many of the card's LNodes are assigned. A card without LNodes shows only the type.
- **Implement by S-IED** is disabled for an AllocationRole that already has an LNode assigned to an IED, in the context menu and in the update S-IED dialog, with the reason shown.
- Legend button in the diagram controls: opens a panel that explains the element icons of the loaded file and the implementation level and type icons.

### Changed

- Pasting a copy: the review lists the pasted element once, with what it holds, the Enter shortcut shows Cmd on a Mac, the stepper marks the current step, the review opens on the pasted element, and Done says the copy stays copied for another paste.
- Moving an element (cut and paste): the review opens on the moved element, and the stepper and key hints read as for a copy.

## [147] - 2026-12-08

### Changed

- Selecting an element of a group in the Explorer opens the group in the diagram, centers exactly that element, zooms in to at least 100% and puts the focus on it, instead of centering the whole group.

## [146] - 2026-12-08

### Added

- **Update** of a substation template (an SSD, or an SCD carrying IEDs) now brings the template's IED and communication changes along with its topology changes. The update is taken whole: the template's additions and changes are applied together, or you cancel, with no choice per change. What your project holds that the newer template lacks stays, marked left out. An update that would also change another IED, or that needs a choice of value, cannot be confirmed: the review shows why. Each instance's own IEDs are updated, names and matching kept. An IED replaced by a real IED, a real IED, and an IED whose engineering right freezes it are left as they are; the review and Confirm list each with the changes of the template that are not applied. An IED of the template that an instance holds no copy of is not added again, and listed.

## [144] - 2026-12-04

### Added

- **Copy to...** on a Function or an Application: copies it into another file of the project. Pick the file and the parent in it, review the copy, then apply. References that name nothing in the other file are dropped; Match and Confirm say which. A Function copy creates no role: its role rows join a role of the other file or stay out. An Application copy creates the role it names when the other file has none, and that role holds only the copied functions.

## [143] - 2026-12-04

### Added

- Unlock an implemented LNode from Structure after reviewing its affected dataflows.

## [142] - 2026-12-02

### Fixed

- Instantiating or updating a template: mapping a bay of the template onto a bay of the project no longer leaves Review saying the preview could not be built, with Next: Confirm greyed out. The element selected in Review stays selected after a choice or a typed value.

## [141] - 2026-12-02

### Added

- **Update S-IED from role**: previews what the role's changes add, change or remove in its S-IED, then applies them.
- Role ISD export and S-IED update errors now show the engine's error code.

## [140] - 2026-12-02

### Added

- Instantiate and Update take a substation template saved as an SSD or as an SCD, from the library or from disk.
- Instantiating a substation template that carries IEDs shows them in the review beside the substation, with the communication they join. An IED whose name the project already holds is proposed a numbered name (S1_1, then S1_2 for the next instance); you can type another, and a name already taken is refused in words. Inputs of those IEDs from an IED the template does not hold are listed: each stays unbound unless you bind it to the element of the project with the same names.
- The review header names the template's file type (SSD or SCD).

## [138] - 2026-12-01

### Added

- Extract as SSD asks which IEDs ride with the Substation, VoltageLevel or Bay before saving: an S-IED serving only that part is included with its communication; an S-IED also serving logical nodes elsewhere (a station HMI, a gateway) is left out: the logical nodes it implements in the file are not allocated to an IED, those only specified on it keep its name; a real IED is included only when ticked, and the file is then saved as an SCD.
- Once saved, what an SSD, SCD or ASD extract left out is listed, in words: the IEDs not included (their implemented logical nodes not allocated to an IED, the ones only specified on them keeping its name), inputs from an IED not in the file, and what moved or was renamed.

## [137] - 2026-12-01

### Fixed

- Hide descendant-count badges for assigned Functions without descendants.

## [136] - 2026-11-30

### Added

- Copy and Paste in the structure: Copy a Function or an Application (right-click, or Ctrl+C / ⌘C), then Paste it on a parent in the same file (Ctrl+V / ⌘V); a Function pasted on a Function becomes one of its subfunctions. The copy is reviewed before it is written: its name where it lands (numbered when taken, or the one you type), and the links it has to elements outside the copy, kept or dropped by kind. Its LNodes bound to an IED start without an allocation. A copy stays on the clipboard, so you can paste it again.

### Changed

- Context menus group Cut, Copy and Paste together, set apart from the other entries.

## [134] - 2026-11-30

### Changed

- Review assigned Functions in a collapsible hierarchy with descendant counts and search by name or path with highlighted matches.

## [133] - 2026-11-30

### Added

- Cut and Paste in the structure: Cut an element (right-click, or Ctrl+X / ⌘X), then Paste it on another parent of the same file (Ctrl+V / ⌘V). The move is reviewed before it is written: where the element goes, its name there (numbered when taken, or the one you type), the references that follow it, and what the move removes. While an element is cut, a bar over the diagram names it; Escape or its Clear button clears the cut, and a cut is dropped when you switch file or project.
- Context menu entries show their keyboard shortcut, and a disabled Paste says why.

## [130] - 2026-11-26

### Changed

- Picking a Function for an AllocationRole: the list groups functions under their full path, typing finds them by name or path, and a function that cannot be chosen says why.

## [128] - 2026-11-26

### Added

- Highlight a node that has been selected via the explorer.

## [128] - 2026-11-24

### Added

- **Export ISD for real IED**: on an allocation role, exports an ISD built from the role's current specification for the real IED implementing it.

## [127] - 2026-11-24

### Changed

- **Implement by S-IED** builds the S-IED by the standard's rules (a logical device per function, LLN0 and LPHD in each, specified types and values).
- No more LD0; logical nodes already implemented by another IED are left out and listed, never taken over. A logical node without a type takes the S-IED's own type of its class, else the first in the project, and a message after the build lists them. When the S-IED cannot be built, the form says why and nothing is written.

## [126] - 2026-11-24

### Changed

- The sidebar panel of a Power System Relation now highlight the selected equipment and allows the user to deselect it.

## [124] - 2026-11-23

### Added

- **Extract as SSD / FSD / ASD** asks where to save first, then shows its progress in the status bar, where you can cancel it until the file is written.

## [123] - 2026-11-23

### Added

- AllocationRole assignments show function hierarchy paths, making same-named Functions and SubFunctions easier to distinguish

## [122] - 2026-11-20

### Added

- When a template is placed or updated, **Confirm** lists what the commit also removes beyond the changes you decided: a container the merge leaves empty and a type no longer used, each with why it goes and what goes with it, counted with the removals.

## [121] - 2026-11-20

### Changed

- Extract as SSD, ASD and FSD is faster on large projects.

## [120] - 2026-11-20

### Changed

- While a template is merged into the project, the progress bar no longer starts over: it only moves forward, says what is being done, and shows how long the current step has taken.

## [119] - 2026-11-20

### Added

- In a template update, an element the template puts under another parent shows where it goes, marked **moved**. Its detail says where it comes from, **Keep in place** leaves it where it is, and Confirm and Done count the moves.

## [118] - 2026-11-20

### Added

- SubFunction sidebars list inherited AllocationRoles as read-only and name the ancestor they come from.
- Hover hints identify the ancestor or assigned descendants blocking AllocationRole assignment.
- AllocationRole sidebars keep conflicting Functions visible but greyed out, with hover hints explaining why they cannot be assigned.

### Changed

- AllocationRole assignment is disabled when an ancestor or descendant already has roles; new SubFunctions also block assignment and explain when roles are inherited.
- The AllocationRole picker shows "Pick an Allocation Role" by default and after each selection, allowing all available roles to be assigned.

## [117] - 2026-11-20

### Fixed

- In the review of a template merge, the arrow in front of an open element points down; it points right only while the element is closed.
- The window to pick a template from the library shows its list, the chosen file and Instantiate laid out as intended, the chosen file name cut to one line.

## [114] - 2026-11-17

### Fixed

- A template you instantiate or update from (FSD, ASD, SSD) and the ISD an S-IED is created from are read on their own, never stored in the project while you review them. The project records the file a template came from under the file's own name; a record of an earlier instantiation under a `TEMP-` name is corrected the next time you update from that file.

## [113] - 2026-11-17

### Fixed

- Reviewing a template merge opens the tree only down to the bays, which stay closed: what a bay holds does not show until you open it, even when the first change sits inside. The closed bay shows how many changes it holds; the N and P keys open the way to each change.

## [112] - 2026-11-16

### Changed

- Reviewing a template merge shows less at once: the tree opens to the bays, and a closed element shows how many changes it holds. Open or close the whole tree from the Expand menu, or what is below one element from its right-click menu.
- The rows of one change share a band, plain or tinted, so you see where the next change starts; the change selected is marked along its rows, wherever they are, and says what goes with it.
- "Changes only" says what it hides, with Show all to see everything again.

## [111] - 2026-11-16

### Changed

- Select equipment for a Power System Relation optionally when creating it; link or change it later from the relation's Details sidebar.

## [110] - 2026-11-13

### Changed

- Reviewing a template merge is faster on large templates.

### Fixed

- Placing or updating a template writes its voltage levels, applications, functions and categories in the template's order, the same on every run.

## [109] - 2026-11-13

### Fixed

- Prevent duplicate LLN0 entries under the same Function or SubFunction, and keep the instance number empty when switching to LLN0.

## [108] - 2026-11-12

### Changed

- When a template is instantiated or updated, the Match step opens on what needs you and what is worth a look: a filter with counts (Needs you, Worth a look, Automatic), one line saying why on each row asking for attention, and the rows placed automatically folded into a count that opens in place.
- In the Match step, the dropdowns group the project elements by where they are (same name, in the place the level above lands in, elsewhere in the project) and say where a new element is created.
- In the Match step, each project substation, voltage level or bay offered for a level of the template says what it holds and which parts of the template are already there.
- When every landing is placed automatically, the merge skips Match: the stepper keeps it, marked with how many it placed automatically, and opens it on a click.
- The Confirm step lists where the template lands by outcome (your choices, choices not kept, created under another name, reused from your project), the rest folded as how many were placed automatically; each element has **Change in Match**, which opens Match with every row shown and that element highlighted.

### Fixed

- The Match step shows the template as one tree: voltage levels side by side under their substation, each bay inside its voltage level, each allocation role on the level it belongs to.
- The Match and Confirm steps list the template's elements in the template's order, the same on every run.
- Closing the merge dialog right after a change no longer leaves the project document in an error state.
- When a template is placed, each bay keeps its own allocation roles and function categories, even when two bays use the same names; Apply used to merge them into one.
- A template's allocation role or function category is reused from the project only where its level lands; a role of the same name elsewhere in the project is no longer taken by itself, and can still be picked in Match.
- A template holding two elements named TEMPLATE side by side is refused with a message naming them, instead of placing only the first.
- A placed template no longer writes a link to an element it does not hold, such as a terminal on another bay's node or a variable applying to a function left out, so the project stays valid; earth terminals name the bay where it lands.
- What a template update adds (a role, a category, a variable, a behaviour description) is written in its instance's own level, not where the update was started.

## [107] - 2026-11-11

### Changed

- Adding an S-IED from a template is saved as one change; the IED is connected to the access points of the new IED.
- Adding an S-IED connects each function LNode to its new logical node, also when it was connected to another IED before; it stops with an error when that LNode has implemented signals.
- Adding an S-IED no longer imports data types from the template that none of its logical nodes use.

## [106] - 2026-11-11

### Changed

- Creating LNodes, DOS/DAS and labels, and switching an LNode type, is saved as one change.
- The data reference of a signal role is relative to its function (e.g. `MMXU1.A.phsA`).
- Adding a label with an id and language that already exist on the DAS is rejected.
- Adding a DOS/DAS no longer creates a second Information signal role or data reference when the file already contains one.
- The LNode sidebar warns below the type select when no other LNode uses the type, because switching the type then deletes it.

## [105] - 2026-11-10

### Changed

- Creating, categorizing and assigning functions, allocation roles and behavior descriptions is saved as one change.
- Assigning a SubFunction to an allocation role also links the role to every Application of the SubFunction's top-level Function.
- Creating a Function or SubFunction with an allocation role links the role to the Applications of its top-level Function and is rejected when a parent Function is already assigned to that role.
- Function categories are found in a Substation also when the file mixes direct and Private-wrapped ones.

## [104] - 2026-11-10

### Changed

- The name check in the creation forms compares only elements of the same type under the same parent.

## [103] - 2026-11-10

### Changed

- The structure opens much faster on files whose LNodes are mapped to IEDs

## [102] - 2026-11-09

### Added

- Search the equipment of a power system relation by name: equals, starts with, ends with or contains
- IED and PHYSICAL are offered as Allocation Role names; a custom name can still be entered

### Changed

- Adding a power system relation is blocked while the selector search is invalid
- The target selector shows the computed XPath read-only

## [101] - 2026-11-03

### Changed

- An extracted FSD places the function at the level it sits at, and keeps everything the function holds.
- An extracted SSD names its substation TEMPLATE.
- An extracted element keeps its link to the template it was made from.
- The Map step of a template update no longer lists variables and behaviour descriptions: they belong to the instance.
- Deleting an application also removes the variables left applying to nothing.
- Extracted files are indented with four spaces and use Windows line endings.

### Fixed

- Cleaning up references to missing elements removes the reference attributes instead of leaving them empty.

## [100] - 2026-11-02

### Fixed

- Keep the LNode Type editable when the LNode is not assigned to an IED

## [99] - 2026-10-30

### Added

- Selecting a note in the Notes overview reveals its element in Structure View, zooms to it and opens its Notes tab

## [98] - 2026-10-27

### Added

- Selecting a grouped element in the Explorer moves the view to its group
- Selecting an element in the Explorer reveals it in Structure View, focuses it and zooms to it
- Clicking an element selects it in the Explorer

## [97] - 2026-10-29

### Added

- Restrict the equipment of a new Power System Relation with a saved selector (same Bay, Voltage Level or Substation and/or equipment types).

## [96] - 2026-10-28

### Changed

- Power System Relation creation now selects conducting equipment from a tree of the substation hierarchy with icons and labels instead of a flat list.

## [95] - 2026-10-27

### Added

- Allocation Role creation now suggests predefined names while still allowing custom names.

## [94] - 2026-10-22

### Added

- Applications can be deleted from Structure after confirmation, either alone or together with their root Function. Deleting with the Function also removes all references to it, emptied function categories and allocation roles, and dataflows involving it; placeholders are kept.

## [93] - 2026-10-22

### Added

- Create named Power System Relations from Functions and SubFunctions and link them to supported conducting equipment. Creation is rejected when an owning Application has no `ENGINEERING ELEMENTS` role.

### Removed

- Manual creation of ProcessResources in Structure is no longer available (context menu entries and creation form removed).

## [91] - 2026-10-15

### Added

- An FSD whose function is a function template (a function with no parent level) can be instantiated: it is placed as a function at the level you start from, whichever it is, or as a subfunction when you start from a function.

### Fixed

- The merge dialog says what it is for to screen readers when it opens ("Places the application template in the project. Nothing is written until Apply.").
- A template file that holds no template of the kind asked for is said in plain words ("“template.asd” holds no application template (ASD). Nothing was written: choose an ASD file.") instead of an internal message.
- The merge dialog's title no longer ends with a dangling "·" when the element you started from has no name in the project.
- Placing an application in a bay that already holds a function named like its root function no longer leaves two functions of that name: the placed one is numbered (`HMI_Fn_1`). An application whose name already carries `_App` followed by more text (`HMI_App_Main`) keeps its name instead of getting a second `_App`.

## [89] - 2026-10-07

### Changed

- Instantiating a function, application or substation template picks the file from the template library; opening a file from disk is offered when the library has no matching file

## [88] - 2026-10-06

### Added

- Notes can be tagged with the categories Feedback, Instantiation and Interlock, shown as colored labels and editable when creating or editing a note
- Tags from other tools are kept when a note is edited, resolved or removed

## [87] - 2026-10-06

### Changed

- Function and SubFunction cards now show the LNode name when exactly one LNode is associated, including LNodes nested under SubFunctions; multiple associated LNodes show a count.
- Card screen-reader labels, including cards inside a group, count only direct child elements.

## [85] - 2026-09-29

### Fixed

- The note form stays open when adding another note immediately after saving

## [84] - 2026-09-29

### Changed

- Diagram nodes and group tiles are now drawn by the shared components in `@septkit/ui`, the same ones the IED Browser uses. The collapsed chevron now points right instead of left, and a child-count capsule's tooltip now names the count as well as the element type (`3 × Function`, previously `Function`).

## [83] - 2026-09-22

### Fixed

- Tooltips on a node card are no longer cut off at the card's edge

## [82] - 2026-09-22

### Changed

- Diagram positions are now calculated by the shared layout engine in `@septkit/ui` instead of an extension-local copy. No change to how the diagram looks or behaves.

## [81] - 2026-09-21

### Added

- Right-click a Substation, VoltageLevel, or Bay and choose "Instantiate" or "Update" then "Project" to instantiate an SSD template into the project, or update an instantiated one, through the merge review.

## [78] - 2026-09-14

### Added

- Right-click a Substation, VoltageLevel, or Bay and choose "Extract as SSD" to export it as a standalone, reusable SSD template.

## [77] - 2026-09-11

### Changed

- Single LNodes under SubFunctions now show up to 20 characters of the LNode name; longer names are truncated and multiple LNodes still show the number count.

## [76] - 2026-08-18

### Added

- The side panel header shows the type of the selected element and a close button that hides the panel and clears the selection.

### Changed

- The side panel stays hidden until the information action of a card is used.
- The highlighted card marks the element the side panel is open for, instead of the last clicked element.
- The element name is shown as a read-only field below the tab bar, and is hidden on the Advanced tab, where the name is already editable, and on the Notes tab.

## [75] - 2026-08-12

### Fixed

- Group chevrons are now hidden when expanding a group would reveal no additional members
- Context-menu action now reads "Expand all"

## [74] - 2026-08-12

### Changed

- The sidebar now opens only via a card's information icon or the new **Information** context-menu entry; clicking a card just selects it

### Fixed

- The sidebar no longer lists the Data Objects of the previously selected LNode

## [73] - 2026-08-11

### Fixed

- Notes can now contain up to 8192 characters.

## [72] - 2026-07-27

### Added

- Instantiate or Update a Function (FSD) or Application (ASD) via the merge review: right-click a node → **Instantiate**/**Update** → Function/Application → pick a `.fsd`/`.asd` file → review the diff tree (accept/skip each change, edit allowed attributes, inspect the source/target XML) → apply atomically, or cancel with no side effects. For ASD, the Application is named `<name>_App`, its root Function `<App>_Fn`, and both are wired into a `FunctionRole` under the matching `FunctionCategory`; re-running **Update** reconciles an existing instance against a changed template without spurious name-only diffs.

## [71] - 2026-07-24

### Fixed

- Right-clicking grouped elements now opens their context menu
- Newly created elements now appear in the structure without reloading

## [69] - 2026-07-16

### Added

- unwrap Private children elements
- Grouping now forms as soon as one collapsed element sits among 2+ siblings, so folding/unfolding is gradual
- Keyboard navigation and screen-reader accessibility for the structure tree: arrow keys move between siblings (left/right), to the parent (up) and into children (down); Enter/Space expand or collapse; Home/End jump to the first/last sibling
- Groups can be collapsed and expanded, showing a compact, scrollable preview of their members when collapsed
- Every card — including grouped members — shows an info button (replacing the expand/collapse chevron) that opens the element in the side panel
- Element titles are shown consistently on the cards and in the side panel using the standard presentation format

### Fixed

- Diagram layout: opened cards keep the order they were opened in (newest next to its group) — no more jumping
- Connections render as one clean, centered bus per parent (no more boxy or split edges)
- Cards and their sub-trees no longer overlap

## [68] - 2026-07-07

### Fixed

- Switching between Allocation Roles updates sidebar content correctly

## [67] - 2026-07-03

### Added

- Elements expand and collapses now by mouse click
- Element levels can be expanded by right click
- Expand All / Collapse All button in the small icon bar
- Mini Map can be toggled in the small icon bar (default deactivated)
- Mini Map allows drag and zoom with mouse

## [66] - 2026-06-30

### Fixed

- ASD extraction: `Function` elements and their children are now placed at their correct hierarchy level (e.g. `Bay`) instead of being incorrectly extracted at `Substation` level.

## [65] - 2026-06-26

### Fixed

- Switching between extensions no longer leaves a broken or stale view

## [64] - 2026-06-17

### Changed

- Hide IED elements

## [63] - 2026-06-03

### Fixed

- Delete button of unsaved labels no longer deletes the wrong label

## [62] - 2026-05-20

### Added

- Project oriented architecture migration

## [61] - 2026-05-19

### Fixed

- DO dropdown no longer disappears after adding a label to a DO/DA in the sidebar

## [60] - 2026-05-19

### Changed

- Add SignalRole for DOS/DAS under direct (Sub)Function parent within Application

## [59] - 2026-05-11

### Added

- FunctionCategoryRef being created on Function/ Subfunction instantiation

## [58] - 2026-05-07

### Fixed

- Fix crash when expanding Function nodes containing LNodes without prefix or lnInst attributes

## [57] - 2026-05-06

### Changed

- Nodes use the centrally defined color

## [56] - 2026-05-04

### Changed

- Redesigned diagram nodes with a children counters by type

### Added

- Ensure SignalRole "Information" is created upon Dos/Das creation

## [55] - 2026-05-03

### Added

- Collapsed siblings of the same element type in the diagram are now grouped into a single container node showing `TagName (count)`

### Changed

- Notes on engineering artifacts now store author, timestamps, and status alongside the note text
- Author is editable until it can be determined by logged in user.
- Tree diagram now opens only the first 2 levels by default, preserves user expand/collapse state across re-renders, hides `Text` elements, and disables auto-follow by default

## [54] - 2026-05-01

### Changed

- Parent-child relationships are now displayed as dashed step connections instead of nested containment boxes

## [53] - 2026-04-30

### Added

- Engineers can add, edit, and delete free-text notes on supported engineering artifacts via a new **Notes** tab in the right sidebar

## [52] - 2026-04-29

### Fixed

- Deleting the last label also removes the empty `Labels` element

## [51] - 2026-04-29

### Fixed

- Deleting a label removes references to it

## [50] - 2026-04-29

### Changed

- Removed predefined subcategories
- Updated function categories based on AdditionalTables

## [49] - 2026-04-24

### Fixed

- Clicking an LNode in the sidebar no longer crashes when no data object is selected
- Preserve `templateUuid` and `originUuid` attributes correctly during FSD/ASD extraction

## [48] - 2026-04-23

### Changed

- Security update

## [47] - 2026-04-23

### Changed

- ASD/FSD extraction includes all inner elements and references

### Fixed

- ASD extraction :
  - Function extraction site is now the same from source to target
  - Empty attributes are now removed at extraction

## [46] - 2026-04-17

### Fixed

- Ensure 'Save a copy' can be successfully executed after ied removal

## [45] - 2026-04-09

### Fixed

- Ensure no originUuid on LNode, SubFunction and Function elements

## [44] - 2026-03-31

## Added

- Function extraction and reference resolution added to Application extraction

## [43] - 2026-03-26

### Fixed

- Correct order of SMV FCDA dataset on export

## [42] - 2026-03-24

### Fixed

- Save Substation name change

## [41] - 2026-03-23

### Fixed

- Ensure mandatory inst attribute on LN0 during S-IED creation

## [40] - 2026-03-19

### Added

- Basic ASD export : the output shows a history entry, and the application cloned at the right place in the process section.

## [39] - 2026-03-12

### Added

- Add DOS/DAS to LNodes

## [38] - 2026-03-12

### Fixed

- Not allowing nameless function or subfunction creation

## [37] - 2026-03-11

### Added

- A predefined list of FunctionCategories and SubCategories is shown for the function Add form
- FunctionCategory and SubCategory selected from the list gets created automatically if not-existing

## [36] - 2026-03-09

### Fixed

- Update uuid and path references in all referencing elements after FSD/ASD instantiation

## [35] - 2026-03-05

### Fixed

- Extract to FSD feature :
  - `lnUuid` removed when empty
  - fixed reference between extracted `Function` and their `FunctionCatRef`
  - `LNodeSpecNaming` reset
  - `templateUuid` and `originUuid` removed on extraction root level

## [34] - 2026-03-03

### Changed

- Adapt available DAS labels

## [33] - 2026-02-26

### Changed

- Detect Application Root Function on ASD instantiation and only create a Root Function if missing

### Fixed

- Instantiate Function Categories always on Substation level during FSD/ASD instantiation
- Prevent duplicate FunctionCatRef elements after FSD/ASD instantiation
- Update FunctionRefs to new Function UUID and path on FSD/ASD instantiation
- Only transfer used Data Model Types on FSD/ASD instantiation

## [32] - 2026-02-19

### Added

- Extract `FunctionCategory` on `Function` and `SubFunction` extraction

### Changed

- Disable category selection for (Sub)Functions which are part of an Application

## [31] - 2026-02-05

### Added

- Data model extraction for `Function` and `SubFunction` extraction feature

## [30] - 2026-02-12

### Fixed

- Ensure unique Function names on FSD instantiation with possibility to edit conflicting names
- Ensure unique uuids after FSD instantiation
- Add (Sub)Function to Application on FSD instantiation

## [29] - 2026-02-05

### Added

- Clean `Function` and reset `LNode` on extraction to FSD

## [28] - 2026-02-04

### Added

- `Function` and `SubFunction` extraction to a new FSD file.

## [27] - 2026-01-29

### Added

- Instance number field for labels to allow multiple labels of the same name
- Automatic instance number recommendations based on existing labels

### Changed

- Prevention of duplicate DOS elements when creating multiple labels in same data object

## [26] - 2025-12-12

### Added

- Include Changelog in build output

### Changed

- Prefill S-IED name with AllocationRole's name when implementing an AllocationRole by S-IED

## [25] - 2025-12-10

### Added

- ProcessResource creation form and context menu
- Assign ProcessResource to Application
- Assign BehaviorDescription to Application

### Changed

- `LNodeSpecNaming` now has the correct namespace
- `Label` element are now created without a namespace
- `Label` elements have the correct `lang` attribute name

## [24]

### Changed

- update all `LNodeSpecNaming` when implementing an Allocation Role

## [23]

### Changed

- Allow SubFunction to have SubCategories

## [22]

### Changed

- Add communication to structure view

## [21]

### Changed

- show Function SubCategories when creating a function

## [20]

### Changed

- On Function creation assign function to application if it is part of an application root function
- UI and file io package update

## [19]

### Added

- Connect S-IED to Default Subnetwork on AllocationRole Implementation
- On Application creation automatically create Root Function on same level and link Function inside Application's Root Function Role
- Assignment of AllocationRoles to Functions and vice versa

### Changed

- `LNodeSpecNaming` is created with the `LNode`
- The `LNode` data model is locked if it is assigned to an (S-)IED
- The `lnType` of the `LNode` and appropriate attributes are synced to the `LNodeSpecNaming`

## [18] - 2025-11-12

### Added

- Auto Follow: Follow the expanded and collapse nodes

### Changed

- Labels: Reset form validation if values change after an error state
- `DOS` and `DAS` creation: do not assume that `DO` and `DA` have `desc` attribute as it is optional.
- Disallow Application creation at SCL root level
- Fix a problem when saving the project was impossible if the user has added
  a function manually (not instantiated)

## [17] - 2025-11-06

### Added

- Create Labels for DAS in LNode Details

## [16] - 2025-11-04

### Added

- Instantiate Function from the context menu

### Removed

- Main Menu: `Instantiate/Function`, we use the context menu

## [13] - 2025-10-17

### Added

- LNode Creation

## [12] - 2025-10-15

### Changed

- support fileio v2.0.4

## [10] - 2025-09-23

### Changed

- Migration to fileio 1.1.0 to consume the one table structure

## [9] - 2025-09-17

### Added

- Create Application Element
- Create Allocation Role Element
- Create Behavior Description

### Changed

- Pinia stores for app, diagram, layout and creation forms
- Dialog container as generic component

## [8] - 2025-09-10

### Added

- Extension load unified for development and production environment

## [7] - 2025-09-12

### Added

- Adding Substation / VoltageLevel / Bay / Function / SubFunction context menu, form and element creation
