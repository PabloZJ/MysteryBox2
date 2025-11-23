import React from "react";
import { createRoot } from "react-dom/client";
import Contacto from "../../../pages/user/Contacto.jsx";

describe("Contacto Component mínimo", () => {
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
        expect(() => root.render(<Contacto />)).not.toThrow();
    });
});
