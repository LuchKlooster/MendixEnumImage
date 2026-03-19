import { createElement, CSSProperties, ReactElement, useEffect, useState } from "react";

interface EnumImageComponentProps {
    enumName: string;
    nameOrCaption: string;
    imageWidth: string;
    imageHeight: string;
    imageAlt: string;
    class: string;
    style?: CSSProperties;
}

declare const mx: {
    data: {
        get(options: {
            xpath: string;
            callback: (objs: Array<{ get(attr: string): unknown }>) => void;
            error: (e: Error) => void;
        }): void;
    };
};

export function EnumImageComponent({
    enumName,
    nameOrCaption,
    imageWidth,
    imageHeight,
    imageAlt,
    class: className,
    style
}: EnumImageComponentProps): ReactElement {
    const [imageBase64, setImageBase64] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!enumName || !nameOrCaption) {
            setImageBase64(null);
            return;
        }

        // Escape single quotes to prevent XPath injection
        const safeEnumName = enumName.replace(/'/g, "''");
        const safeNameOrCaption = nameOrCaption.replace(/'/g, "''");

        const xpath =
            `//ConventCommons.MxObjectEnumValue` +
            `[ConventCommons.MxObjectEnumValue_MxObjectEnum/ConventCommons.MxObjectEnum/EnumName = '${safeEnumName}']` +
            `[(Name = '${safeNameOrCaption}') or (Caption = '${safeNameOrCaption}')]`;

        mx.data.get({
            xpath,
            callback(objs) {
                if (objs.length > 0) {
                    const raw = objs[0].get("ImageBase64");
                    setImageBase64(typeof raw === "string" && raw.length > 0 ? raw : null);
                    setError(null);
                } else {
                    setImageBase64(null);
                    setError(null);
                }
            },
            error(e) {
                console.error("[EnumImage] XPath error:", e);
                setError(e.message);
            }
        });
    }, [enumName, nameOrCaption]);

    const imgStyle: CSSProperties = {
        width: imageWidth || undefined,
        height: imageHeight || undefined
    };

    if (error) {
        return (
            <div className={`enum-image-widget enum-image-error ${className}`} style={style}>
                <span title={error}>⚠</span>
            </div>
        );
    }

    if (!imageBase64) {
        return <div className={`enum-image-widget enum-image-empty ${className}`} style={style} />;
    }

    // ImageBase64 may be: a full <img> HTML string, a data URI, or raw base64
    let src: string;
    if (imageBase64.startsWith("<img")) {
        const match = imageBase64.match(/src="([^"]+)"/);
        src = match ? match[1] : "";
    } else if (imageBase64.startsWith("data:")) {
        src = imageBase64;
    } else {
        src = `data:image/png;base64,${imageBase64}`;
    }

    return (
        <div className={`enum-image-widget ${className}`} style={style}>
            <img src={src} alt={imageAlt} style={imgStyle} className="enum-image-img" />
        </div>
    );
}
