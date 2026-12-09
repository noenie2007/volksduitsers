document.addEventListener("DOMContentLoaded", function () {

    /* ===== HAMBURGER (veilig) ===== */
    const hamburger = document.querySelector('.mobile-topbar .hamburger');
    const mobileNav = document.querySelector('.mobile-topbar .mobile-nav');

    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });
    }

    /* ===== INHOUDSOPGAVE ===== */
    const toc = document.getElementById("toc");
    if (!toc) return;

    const h2s = document.querySelectorAll("h2");
    let sectionCounter = 0;

    h2s.forEach((h2) => {
        sectionCounter++;
        let subCounter = 0;

        const h2Id = "section-" + sectionCounter;
        h2.id = h2Id;

        h2.textContent = sectionCounter + ". " + h2.textContent;

        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = "#" + h2Id;
        a.textContent = h2.textContent;
        li.appendChild(a);

        const subList = document.createElement("ul");

        let next = h2.nextElementSibling;

        while (next && next.tagName !== "H2") {
            if (next.tagName === "H3") {
                subCounter++;
                const h3Id = h2Id + "-" + subCounter;
                next.id = h3Id;

                next.textContent =
                    sectionCounter + "." + subCounter + " " + next.textContent;

                const subLi = document.createElement("li");
                const subA = document.createElement("a");
                subA.href = "#" + h3Id;
                subA.textContent = next.textContent;

                subLi.appendChild(subA);
                subList.appendChild(subLi);
            }
            next = next.nextElementSibling;
        }

        if (subList.children.length > 0) {
            li.appendChild(subList);
        }

        toc.appendChild(li);
    });
});

const tocHeader = document.querySelector(".toc-header");
const tocList = document.getElementById("toc");

if (tocHeader && tocList) {
    tocHeader.addEventListener("click", function () {
        tocList.style.display =
            tocList.style.display === "none" ? "block" : "none";
    });
}
