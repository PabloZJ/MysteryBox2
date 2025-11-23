import React from "react";
import { render } from "@testing-library/react";
import CreateModal from "../../../components/organisms/CreateModal";

describe("CreateModal render", () => {
    it("renderiza sin explotar", () => {
        render(
        <CreateModal
            isOpen={true}
            onClose={() => {}}
            onSubmit={async () => {}}
            inputsConfig={[]}
            title="Test"
            submitText="Enviar"
            initialData={{}}
        />
        );
    });
});
