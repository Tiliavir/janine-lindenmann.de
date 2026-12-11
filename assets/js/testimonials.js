/* ------------------------------------------------------ */
/* Testimonials: arrow buttons page through the swipe row */
/* ------------------------------------------------------ */
const testimonialsRow = document.getElementById("testimonials-row");

if (testimonialsRow) {
    document.querySelectorAll("[data-testimonials-step]").forEach((button) => {
        button.addEventListener("click", () => {
            const step = Number(button.dataset.testimonialsStep);
            const maxScroll =
                testimonialsRow.scrollWidth - testimonialsRow.clientWidth;
            const atStart = testimonialsRow.scrollLeft <= 1;
            const atEnd = testimonialsRow.scrollLeft >= maxScroll - 1;

            if (step > 0 && atEnd) {
                testimonialsRow.scrollTo({ left: 0 });
            } else if (step < 0 && atStart) {
                testimonialsRow.scrollTo({ left: maxScroll });
            } else {
                testimonialsRow.scrollBy({
                    left: step * testimonialsRow.clientWidth,
                });
            }
        });
    });
}
