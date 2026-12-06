import {Token} from "./HtmlTokenizer";

type PlaceHolderType = "content" | "attribute";

export interface PlaceHolder {
    placeHolderId: string;
    elementId: string; //todo: bundle per element. ElementFiller contains a list of placeholders.
    type: PlaceHolderType;
    nodeIndex: number;  //todo: make this depend on type.
    attributeName: string; //todo: make this depend on type.
    textParts: string[]; //place placeholder text in between each array item.
}

export function createTextPlaceholders(token: Token, type: PlaceHolderType, elementId: string | undefined, nodeIndex: number, attributeName: string): PlaceHolder[] {
    let text = token.cursor.getText(token.pos, token.length);
    if (!text.includes("{")) {
        return [];
    }
    if (elementId == null)
        throw new Error("Element must have an id to use placeholders.");

    let placeholders: PlaceHolder[] = [];
    let rx = /{(\S+)}/gm;
    let match: RegExpExecArray | null;
    while ((match = rx.exec(text)) != null) {
        let name = match[1];
        placeholders.push({
            placeHolderId: match[1],
            elementId,
            type,
            nodeIndex,
            attributeName,
            textParts: text.split(match[0]),
        });
    }

    return placeholders;
}