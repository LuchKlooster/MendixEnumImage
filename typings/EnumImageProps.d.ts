/**
 * This file was generated from EnumImage.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { CSSProperties } from "react";
import { DynamicValue } from "mendix";

export interface EnumImageContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    enumName: DynamicValue<string>;
    nameOrCaption: DynamicValue<string>;
    imageWidth: string;
    imageHeight: string;
    imageAlt?: DynamicValue<string>;
}

export interface EnumImagePreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    enumName: string;
    nameOrCaption: string;
    imageWidth: string;
    imageHeight: string;
    imageAlt: string;
}
