/* =========================================
   ETHIO MOCK EXAM
   GLOBAL THEME SYSTEM
========================================= */

(function () {

    function getTheme() {
        return localStorage.getItem("ethioTheme") || "light";
    }


    function applyTheme() {

        const theme = getTheme();

        let dark = false;

        if (theme === "dark") {
            dark = true;
        }

        if (theme === "system") {

            dark = window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;

        }

        document.documentElement.classList.toggle(
            "dark",
            dark
        );

        document.body.classList.toggle(
            "dark",
            dark
        );

    }


    /* Make function available to Settings */

    window.applyTheme = applyTheme;


    /* Apply immediately */

    applyTheme();


    /* Watch system theme */

    const systemTheme =
        window.matchMedia(
            "(prefers-color-scheme: dark)"
        );


    systemTheme.addEventListener(
        "change",
        function () {

            if (
                getTheme() === "system"
            ) {

                applyTheme();

            }

        }
    );


})();