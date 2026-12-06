// The studio page's filters, by genre and by platform, and the numbers at the top.
// Without JavaScript every game shows, the filters stay hidden and the numbers are the ones written in the page.
(function () {
	var games = Array.prototype.slice.call(document.querySelectorAll('[data-stage]'));
	var filters = document.querySelector('.filters');
	if (!games.length) return;

	// The numbers at the top count the games of each stage.
	Array.prototype.forEach.call(document.querySelectorAll('[data-count]'), function (number) {
		number.textContent = games.filter(function (game) {
			return game.getAttribute('data-stage') === number.getAttribute('data-count');
		}).length;
	});

	if (!filters) return;
	var chosen = { cat: 'all', plat: 'all' };
	var shown = filters.querySelector('[data-shown]');
	var empty = document.querySelector('.empty');

	function fits(game, cat, plat) {
		return (cat === 'all' || game.getAttribute('data-cat') === cat) &&
			(plat === 'all' || game.getAttribute('data-plat').split(' ').indexOf(plat) >= 0);
	}

	function update() {
		var count = 0;
		games.forEach(function (game) {
			game.hidden = !fits(game, chosen.cat, chosen.plat);
			if (!game.hidden) count++;
		});
		// A shelf with no game left disappears, heading and all.
		Array.prototype.forEach.call(document.querySelectorAll('[data-section]'), function (shelf) {
			shelf.hidden = !shelf.querySelector('[data-stage]:not([hidden])');
		});
		if (empty) empty.hidden = count > 0;
		Array.prototype.forEach.call(filters.querySelectorAll('[data-filter]'), function (button) {
			var kind = button.getAttribute('data-filter');
			var value = button.getAttribute('data-value');
			button.setAttribute('aria-pressed', String(chosen[kind] === value));
			var n = button.querySelector('.n');
			if (n) {
				n.textContent = games.filter(function (game) { return fits(game, value, chosen.plat); }).length;
			}
		});
		if (shown) shown.textContent = count === 1 ? '1 game shown' : count + ' games shown';
	}

	filters.addEventListener('click', function (event) {
		var button = event.target.closest('[data-filter]');
		if (!button) return;
		chosen[button.getAttribute('data-filter')] = button.getAttribute('data-value');
		update();
	});

	filters.hidden = false;
	update();
})();
