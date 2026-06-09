// Sidebar nav active state
const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');
allSideMenu.forEach(item => {
	item.addEventListener('click', function () {
		allSideMenu.forEach(i => i.parentElement.classList.remove('active'));
		item.parentElement.classList.add('active');
	});
});

// Toggle sidebar
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
menuBtn.addEventListener('click', () => sidebar.classList.toggle('hide'));

// Responsive sidebar default
if (window.innerWidth < 768) sidebar.classList.add('hide');
window.addEventListener('resize', () => {
	if (window.innerWidth < 768) sidebar.classList.add('hide');
});

// Search on mobile
const searchForm = document.getElementById('searchForm');
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');

searchBtn.addEventListener('click', function (e) {
	if (window.innerWidth < 576) {
		e.preventDefault();
		searchForm.classList.toggle('show');
		if (!searchForm.classList.contains('show')) searchInput.value = '';
	}
});
window.addEventListener('resize', () => {
	if (window.innerWidth > 576) searchForm.classList.remove('show');
});

// Dark mode
document.getElementById('switch-mode').addEventListener('change', function () {
	document.body.classList.toggle('dark', this.checked);
});

// Attendance tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
	btn.addEventListener('click', function () {
		document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
		btn.classList.add('active');
		document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
		document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
	});
});
