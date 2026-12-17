// Resume / Projects tabs. One panel is always open: clicking the open tab does nothing,
// clicking the other switches. Arrow keys move between tabs, and the choice is kept in
// the URL (#resume, #projects) so links and the back button work.
(function () {
    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    const panelFor = (tab) => document.getElementById(tab.getAttribute("aria-controls"));

    function select(tab, { focus = false, updateHash = true } = {}) {
        if (!tab) return;
        tabs.forEach((t) => {
            const on = t === tab;
            t.setAttribute("aria-selected", String(on));
            t.tabIndex = on ? 0 : -1;
            panelFor(t).hidden = !on;
        });
        if (focus) tab.focus();
        if (updateHash) {
            const id = tab.getAttribute("aria-controls");
            if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
        }
    }

    tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => {
            if (tab.getAttribute("aria-selected") !== "true") select(tab);
        });
        tab.addEventListener("keydown", (e) => {
            const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (step) {
                e.preventDefault();
                select(tabs[(i + step + tabs.length) % tabs.length], { focus: true });
            } else if (e.key === "Home" || e.key === "End") {
                e.preventDefault();
                select(e.key === "Home" ? tabs[0] : tabs[tabs.length - 1], { focus: true });
            }
        });
    });

    const fromHash = () => tabs.find((t) => "#" + t.getAttribute("aria-controls") === location.hash);
    select(fromHash() || tabs[0], { updateHash: false });
    window.addEventListener("hashchange", () => select(fromHash(), { updateHash: false }));

    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
})();
