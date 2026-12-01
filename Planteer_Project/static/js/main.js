document.addEventListener("DOMContentLoaded", function () {

    const currentPath = window.location.pathname;

    const navLinks = document.querySelectorAll(
        ".navbar a[href]"
    );

    navLinks.forEach(link => {

        if (link.pathname === currentPath) {

            link.classList.add("active");

            link.setAttribute(
                "aria-current",
                "page"
            );

        }

    });

    // Search countries inside the Filter dropdown

    const countrySearch = document.querySelector(
        "[data-country-filter-search]"
    );

    if (countrySearch) {

        const options = document.querySelectorAll(
            "[data-country-filter-option]"
        );

        countrySearch.addEventListener("input", function () {

            const query = this.value.trim().toLowerCase();

            options.forEach(option => {

                const name = option.textContent
                    .trim()
                    .toLowerCase();

                option.hidden = !name.includes(query);

            });

        });

    }

});