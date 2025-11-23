let container = null;

export const generarMensaje = (mensaje, tipo = "info", duracion = 3000) => {
    if (!container) {
        container = document.createElement("div");
        container.style.position = "fixed";
        container.style.bottom = "20px";
        container.style.right = "20px";
        container.style.display = "flex";
        container.style.flexDirection = "column";
        container.style.gap = "10px";
        container.style.zIndex = 9999;
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");

    toast.style.minWidth = "250px";
    toast.style.padding = "12px 20px";
    toast.style.borderRadius = "8px";
    toast.style.fontWeight = "bold";
    toast.style.boxShadow = "0 4px 6px rgba(0,0,0,0.15)";
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "all 0.3s ease";

    const colors = {
        success: "#4ade80",
        error: "#f87171",
        warning: "#facc15",
        info: "#60a5fa",
    };
    toast.style.backgroundColor = colors[tipo] || colors.info;
    toast.style.color = "#1e293b";

    toast.textContent = mensaje;

    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateX(0)";
    });

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
        toast.addEventListener("transitionend", () => toast.remove());
    }, duracion);
};
