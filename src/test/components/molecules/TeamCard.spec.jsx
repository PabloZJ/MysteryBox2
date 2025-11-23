import React from "react";
import { render, screen } from "@testing-library/react";
import TeamCard from "../../../components/molecules/TeamCard";

describe("TeamCard Component", () => {
    const props = {
        name: "Juan Pérez",
        role: "Desarrollador",
        img: "test-image.jpg",
    };

    it("renderiza el nombre", () => {
        render(<TeamCard {...props} />);
        expect(screen.getByText(props.name)).toBeTruthy();
    });

    it("renderiza el rol", () => {
        render(<TeamCard {...props} />);
        expect(screen.getByText(props.role)).toBeTruthy();
    });

    it("renderiza la imagen si se proporciona", () => {
        render(<TeamCard {...props} />);
        const img = screen.getByRole("img", { name: props.name });
        expect(img).toBeTruthy();
        expect(img.getAttribute("src")).toBe(props.img);
    });

    it("no renderiza imagen si no se proporciona", () => {
        render(<TeamCard name={props.name} role={props.role} />);
        const images = screen.queryAllByRole("img");
        expect(images.length).toBe(0);
    });
});
