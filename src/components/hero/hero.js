let hero = (() => {
	const $hero = document.querySelector('section.hero');

	let init = () => {
		if (!$hero) return;

		_setupListeners();
	};

	let _setupListeners = () => {
		const $scrollDown = $hero.querySelector('.hero__footer button');

		$scrollDown?.addEventListener('click', () => {
			const $next = $hero.nextElementSibling;

			$next?.scrollIntoView({ behavior: 'smooth', block: 'start' });
		});
	};

	init();
})();
