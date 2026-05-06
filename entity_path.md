# Entity Column Data Attributes

## Overview

The Entity column in the table view uses data attributes for click handling, consistent with other CLICKABLE_COLUMNS.

## Data Attributes

All clickable columns (including Entity) have the following data attributes on their `<td>` elements:

| Attribute | Description | Example |
|-----------|-------------|---------|
| `data-entity-column` | The column name | `Entity`, `Publication`, `Venue`, etc. |
| `data-entity-title` | The display value from the Entity column | `"John Doe"`, `"ICIR 2024"`, etc. |
| `data-entity-uri` | The URI value from the URI column | `https://...` |
| `data-entity-type` | The current entity type from state | `Author`, `Publication`, `Venue`, etc. |

## Click Handling

The `handleCellClick` function in `js/tableView.js` handles clicks on cells with the `clickable-cell` class:

1. Extracts `entityColumn`, `entityType`, and `entityTitle` from dataset
2. Creates/updates filters with the clicked entity value
3. Dispatches `updateState` event with new filters and resets page to 1

## Related Code

- **Rendering**: `js/tableView.js:115-131` - Entity column rendering
- **Click handling**: `js/tableView.js:176-211` - `handleCellClick` function
- **Constants**: `js/tableView.js:2` - `CLICKABLE_COLUMNS` array

## Notes

- Entity column previously rendered as a direct link (`<a href>`), now uses unified click handling via data attributes
- This change makes Entity column behave consistently with other clickable columns