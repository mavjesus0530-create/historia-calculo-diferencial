const form = document.querySelector("#derivative-form");
const input = document.querySelector("#x-value");
const result = document.querySelector("#derivative-result");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const x = Number(input.value);
    if (!Number.isFinite(x)) {
        result.textContent = "Escribe un número válido para x.";
        return;
    }

    const slope = 2 * x;
    result.textContent = `Si x = ${x}, entonces f′(x) = 2 × ${x} = ${slope}.`;
});
