import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

let hero = (() => {
	const $hero = document.querySelector('section.hero');

	let init = () => {
		if (!$hero) return;

		_animate();
		_setupListeners();
	};

	let _animate = () => {
		const $rays = $hero.querySelector('.hero__rays');
		const $logo = $hero.querySelector('.hero__logo');
		const $title = $hero.querySelector('.hero__title');
		const $caption = $hero.querySelector('.hero__caption');
		const $footer = $hero.querySelector('.hero__footer');

		const title = SplitText.create($title, {
			type: 'chars',
			smartWrap: true,
			charsClass: 'hero__char',
		});

		// исходные состояния элементов. Центровка задана в процентах, а x/y
		// сбрасываем в 0, чтобы gsap не учитывал css-translate второй раз
		gsap.set($rays, {
			x: 0,
			y: 0,
			xPercent: -48.9,
			yPercent: -58.3,
			opacity: 0,
			scale: 0.3,
		});
		gsap.set($logo, {
			x: 0,
			y: 0,
			xPercent: -50,
			yPercent: -50,
			opacity: 0,
			scale: 0.2,
		});
		gsap.set($footer, { xPercent: -50, opacity: 0, y: 20 });
		gsap.set($caption, { opacity: 0, y: 20 });
		gsap.set(title.chars, { opacity: 0 });

		$hero.classList.remove('hero--intro');

		const tl = gsap.timeline({
			defaults: { ease: 'expo.out' },
			onComplete: () => $hero.classList.add('hero--ready'),
		});

		const typeStart = 0.7;
		const typeDuration = title.chars.length * 0.05;

		// лучи вылетают из глубины космоса, герб проявляется вслед за ними
		tl.to($rays, { opacity: 1, scale: 1, duration: 1.8 }, 0)
			.to($logo, { opacity: 1, scale: 1, duration: 2 }, 0.25)
			// заголовок печатается по буквам
			.to(
				title.chars,
				{ opacity: 1, duration: 0.01, stagger: 0.05, ease: 'none' },
				typeStart
			)
			.to(
				$caption,
				{ opacity: 1, y: 0, duration: 0.9 },
				typeStart + typeDuration
			)
			.to(
				$footer,
				{ opacity: 1, y: 0, duration: 0.9 },
				typeStart + typeDuration + 0.25
			);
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
