import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

let predictionSection = (() => {
	const $section = document.querySelector('section.prediction-section');
	const $background = $section?.querySelector(
		'.prediction-section__background'
	);
	const $text = $section?.querySelector('.prediction-section__field-text');
	const $dice = $section?.querySelector('.prediction-section__button svg');

	const AMP_MIN = 6;
	const AMP_MAX = 38;
	const X_RATIO = 0.3;
	const CLIPPED_RATIO = 0.25;
	const TYPE_SPEED = 0.045;
	const TYPE_MIN = 0.5;
	const DICE_ROLL = '--is-rolling';
	const TYPING = '--is-typing';

	let typing = null;

	let _reduced = () =>
		window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	let init = () => {
		if (!$section || !$background) return;

		$dice?.addEventListener('animationend', () => {
			$dice.classList.remove(DICE_ROLL);
		});

		$section.addEventListener('prediction:next', (event) => {
			_rollDice();
			_type(event.detail?.phrase);
		});

		let mediaQuery = gsap.matchMedia();

		mediaQuery.add('(prefers-reduced-motion: no-preference)', () => {
			const $root = $background.querySelector('svg > g');
			if (!$root) return;

			const shapes = gsap.utils.toArray('path, circle', $root);
			if (!shapes.length) return;

			const sizes = shapes.map((el) => el.getBBox().width);
			const min = Math.min(...sizes);
			const max = Math.max(...sizes);

			shapes.forEach((el, index) => {
				const depth = max === min ? 0.5 : (sizes[index] - min) / (max - min);
				const amp =
					gsap.utils.mapRange(0, 1, AMP_MIN, AMP_MAX, depth) *
					(el.parentElement === $root ? 1 : CLIPPED_RATIO);

				const dir = index % 2 ? -1 : 1;

				gsap.set(el, {
					'--star-depth-y': `${amp * dir}px`,
					'--star-depth-x': `${amp * X_RATIO * -dir}px`,
				});
			});

			gsap.fromTo(
				$background,
				{ '--star-shift': -1 },
				{
					'--star-shift': 1,
					ease: 'none',
					scrollTrigger: {
						trigger: $section,
						start: 'top bottom',
						end: 'bottom top',
						scrub: true,
					},
				}
			);
		});
	};

	let _type = (phrase) => {
		if (!$text || !phrase) return;

		typing?.kill();

		if (_reduced()) {
			$text.textContent = phrase;
			$text.classList.remove(TYPING);
			$text.removeAttribute('aria-busy');
			return;
		}

		$text.textContent = '';
		$text.classList.add(TYPING);
		$text.setAttribute('aria-busy', 'true');

		typing = gsap.to($text, {
			duration: Math.max(phrase.length * TYPE_SPEED, TYPE_MIN),
			ease: 'none',
			text: { value: phrase },
			onComplete: () => {
				$text.classList.remove(TYPING);
				$text.removeAttribute('aria-busy');
			},
		});
	};

	let _rollDice = () => {
		if (!$dice || _reduced()) return;

		$dice.classList.remove(DICE_ROLL);
		void $dice.offsetWidth;
		$dice.classList.add(DICE_ROLL);
	};

	init();
})();
