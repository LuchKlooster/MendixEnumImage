import { createElement, ReactElement } from "react";
import { EnumImagePreviewProps } from "../typings/EnumImageProps";

export function preview({ enumName, nameOrCaption, imageWidth, imageHeight }: EnumImagePreviewProps): ReactElement {
    const style = {
        width: imageWidth || 32,
        height: imageHeight || 32,
        background: "#e0e0e0",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "10px",
        color: "#888",
        borderRadius: "4px"
    };

    const label = enumName && nameOrCaption ? `${enumName} / ${nameOrCaption}` : "Enum Image";

    return (
        <div className="enum-image-widget" title={label}>
            <div style={style}>IMG</div>
        </div>
    );
}

export function getPreviewCss(): string {
    return `
.enum-image-widget {
    display: inline-block;
}
    `;
}
