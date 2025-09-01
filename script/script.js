document.addEventListener("DOMContentLoaded", function () {
	const navMenu = document.getElementById("navbarNavAltMarkup");
	const navLinks = document.querySelectorAll(".nav-link");

	const bsCollapse = new bootstrap.Collapse(navMenu, { toggle: false });

	navLinks.forEach(link => {
		link.addEventListener("click", function (e) {
			e.preventDefault();

			const target = this.getAttribute("href");
			const targetElement = document.querySelector(target);
			if (targetElement) {
				targetElement.scrollIntoView({ behavior: "smooth" });
			}

			bsCollapse.hide();
		});
	});
});
