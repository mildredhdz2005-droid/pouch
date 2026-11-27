// JavaScript principal de POUCH

document.addEventListener("DOMContentLoaded", () => {
  const searchToggle = document.querySelector("[data-search-toggle]");
  const searchForm = document.querySelector("[data-search-form]");
  const searchInput = document.querySelector("#busqueda-sitio");
  const searchResult = document.querySelector("[data-search-result]");

  // Mostrar y ocultar el buscador.
  if (searchToggle && searchForm) {
    searchToggle.addEventListener("click", () => {
      const isHidden = searchForm.hidden;
      searchForm.hidden = !isHidden;
      searchToggle.setAttribute("aria-expanded", String(isHidden));

      if (isHidden && searchInput) {
        searchInput.focus();
      }
    });

    // Buscar contenido dentro de las secciones de la página.
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const query = searchInput ? searchInput.value.trim().toLocaleLowerCase("es") : "";

      if (!searchResult) return;

      if (!query) {
        searchResult.textContent = "Escribe una palabra para comenzar la búsqueda.";
        return;
      }

      const sections = Array.from(document.querySelectorAll("main section, footer"));
      const match = sections.find((section) =>
        section.textContent.toLocaleLowerCase("es").includes(query)
      );

      if (match) {
        const heading = match.querySelector("h1, h2, h3");
        searchResult.textContent = heading
          ? `Resultado encontrado: ${heading.textContent.trim()}.`
          : "Se encontró contenido relacionado.";
        match.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        searchResult.textContent = "No se encontraron resultados. Intenta con otra palabra.";
      }
    });

    // Cerrar el buscador con Escape.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !searchForm.hidden) {
        searchForm.hidden = true;
        searchToggle.setAttribute("aria-expanded", "false");
        searchToggle.focus();
      }
    });
  }
});
