

document.addEventListener('DOMContentLoaded', () => {

	const container = document.querySelector('.image-grid');

	const items = Array.from(container.querySelectorAll('.grid-item'));

	items.sort((a,b) => {

		// interpret many different types of dates in here ¿? ; 

		const cleanDateA = a.dataset.date.replace(/^(\d{4}):(\d{2}):(\d{2})/, '$1-$2-$3');
        const cleanDateB = b.dataset.date.replace(/^(\d{4}):(\d{2}):(\d{2})/, '$1-$2-$3');

        const dateA = new Date(cleanDateA);
        const dateB = new Date(cleanDateB);

		return dateA - dateB;
	});

	items.forEach(item => container.appendChild(item));
});