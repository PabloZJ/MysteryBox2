import React from "react";
import { createRoot } from "react-dom/client";
import Nosotros from "../../../pages/user/Nosotros.jsx";

describe("Nosotros Component mínimo", () => {
    let container;

    beforeEach(() => {
        container = document.createElement("div");
        document.body.appendChild(container);
    });

    afterEach(() => {
        document.body.removeChild(container);
        container = null;
    });

    it("se renderiza sin explotar", () => {
        const root = createRoot(container);
        expect(() => root.render(<Nosotros />)).not.toThrow();
    });
});
