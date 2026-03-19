# Enum Image widget

Displays the image associated with an enumeration value, retrieved from the **Enumeration Reflection** part of module [**ConventCommons**](https://marketplace.mendix.com/link/component/253866). Given an enum name and a value key or caption, the widget looks up the corresponding `ImageBase64` field and renders it as an `<img>` element.

---

## Prerequisites

This widget reads data from the **Enumeration Reflection** part of module [**ConventCommons**](https://marketplace.mendix.com/link/component/253866). 
The module must be imported into your Mendix app and Enumeration Reflection must be activated, -after startup microflow active- to have the enum images populated in `ConventCommons.MxObjectEnumValue` before the widget can display anything.

---

## Installation

1. Import EnumImage widget from the Marketplace or copy `conventsystems.EnumImage.mpk` into the `widgets/` folder of your Mendix project.
2. In Studio Pro, choose **App > Synchronize App Directory** (F4).
3. The widget appears in the toolbox under **Images, videos & files**.

---

## Configuration

### Enum group

| Property | Required | Description |
|---|---|---|
| **Enum name** | Yes | Fully qualified path to the enumeration, e.g. `MyModule.MyEntity/MyEnum`. Accepts an expression so you can pass a dynamic value. |
| **Name or Caption** | Yes | The enum value key (`Name`) or its caption to match. Accepts an expression. |

### Image group

| Property | Required | Default | Description |
|---|---|---|---|
| **Width** | No | *(auto)* | CSS width of the rendered image, e.g. `32px` or `2rem`. Leave empty to let the image use its natural width. |
| **Height** | No | *(auto)* | CSS height of the rendered image, e.g. `32px` or `2rem`. Leave empty to let the image use its natural height. |
| **Alt text** | No | *(empty)* | Accessible alternative text for the image. Accepts an expression. |

---

## Behaviour

- When both **Enum name** and **Name or Caption** are provided, the widget queries `ConventCommons.MxObjectEnumValue` via XPath and reads the `ImageBase64` attribute.
- The `ImageBase64` value may be stored as:
  - a raw Base64 string → rendered as `data:image/png;base64,…`
  - a data URI (`data:image/…`) → used as-is
  - a full `<img src="…">` HTML string → the `src` attribute is extracted and used
- While no image is found the widget renders an empty, collapsed `<div>`.
- If the XPath query fails a warning icon (`⚠`) is shown with the error message in its tooltip, and the error is logged to the browser console.

---

## Styling

The widget renders the following HTML structure:

```html
<div class="enum-image-widget mx-name-…">
    <img class="enum-image-img" src="…" alt="…" />
</div>
```

Available CSS classes:

| Class | When present |
|---|---|
| `enum-image-widget` | Always — on the outer `<div>` |
| `enum-image-img` | Always — on the `<img>` |
| `enum-image-empty` | No image found (no match or empty value) |
| `enum-image-error` | XPath error occurred |

Example — override the image size via app stylesheet:

```css
.enum-image-widget .enum-image-img {
    width: 24px;
    height: 24px;
    object-fit: contain;
}
```

---

## License

Apache-2.0 — © 2026 ConventSystems. All rights reserved.
