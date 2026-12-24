import Alpine from 'alpinejs';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { countdown } from '../../assets/javascript/utils/countdown';

gsap.registerPlugin(SplitText);

Alpine.magic('countdown', () => countdown);

let bestSection = (() => {
	const $section = document.querySelector('section.best-section');
	const $name = $section?.querySelector('.best-section__name');

	// сколько секунд висит слово-титул и настоящая фамилия
	const WORD_HOLD = 1.0;
	const NAME_HOLD = 5;

	// буквы влетают снизу с поворотом
	const LETTERS_FROM = { yPercent: 100, rotation: -12, opacity: 0 };
	const LETTERS_TO = {
		yPercent: 0,
		rotation: 0,
		opacity: 1,
		duration: 0.7,
		stagger: 0.04,
		ease: 'back.out(1.8)',
	};

	// и улетают вверх
	const LETTERS_OUT = {
		yPercent: -50,
		rotation: 0,
		opacity: 0,
		duration: 0.5,
		stagger: 0.02,
		ease: 'power2.in',
	};

	const realName = $name?.textContent.trim();
	let split = null;

	let init = () => {
		if (!$section || !$name || !realName) return;

		// слова-титулы приходят инлайном из alpine, когда секция попала во вьюпорт
		$section.addEventListener(
			'best:names',
			(event) => _animate(event.detail?.names),
			{ once: true }
		);
	};

	// подменяем текст и разбиваем его на буквы
	let _letters = (word) => {
		split?.revert();
		$name.textContent = word;
		split = SplitText.create($name, { type: 'chars' });

		return split.chars;
	};

	let _animate = (names) => {
		if (!names?.length) return;

		let _next = (index) => {
			// после всех слов показываем настоящую фамилию и начинаем заново
			const isFinal = index >= names.length;
			const chars = _letters(isFinal ? realName : names[index]);

			gsap.fromTo(chars, LETTERS_FROM, {
				...LETTERS_TO,
				onComplete: () => {
					gsap.delayedCall(isFinal ? NAME_HOLD : WORD_HOLD, () => {
						gsap.to(chars, {
							...LETTERS_OUT,
							onComplete: () => _next(isFinal ? 0 : index + 1),
						});
					});
				},
			});
		};

		_next(0);
	};

	init();
})();
