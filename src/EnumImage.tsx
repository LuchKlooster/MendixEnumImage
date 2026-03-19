import { createElement, ReactElement } from "react";

import { EnumImageContainerProps } from "../typings/EnumImageProps";
import { EnumImageComponent } from "./components/EnumImageComponent";

import "./ui/EnumImage.css";

export function EnumImage(props: EnumImageContainerProps): ReactElement {
    const enumName = props.enumName?.value ?? "";
    const nameOrCaption = props.nameOrCaption?.value ?? "";
    const imageAlt = props.imageAlt?.value ?? "";

    return (
        <EnumImageComponent
            enumName={enumName}
            nameOrCaption={nameOrCaption}
            imageWidth={props.imageWidth}
            imageHeight={props.imageHeight}
            imageAlt={imageAlt}
            class={props.class}
            style={props.style}
        />
    );
}
