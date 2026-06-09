// Sidebar active link
const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');
allSideMenu.forEach(item => {
	item.addEventListener('click', function () {
		allSideMenu.forEach(i => i.parentElement.classList.remove('active'));
		item.parentElement.classList.add('active');
	});
});

// Toggle Sidebar
const menuBar = document.querySelector('#content nav .bx.bx-menu');
const sidebar = document.getElementById('sidebar');
menuBar.addEventListener('click', function () {
	sidebar.classList.toggle('hide');
});

// Search bar on mobile
const searchButton = document.querySelector('#content nav form .form-input button');
const searchButtonIcon = document.querySelector('#content nav form .form-input button .bx');
const searchForm = document.querySelector('#content nav form');

searchButton.addEventListener('click', function (e) {
	if (window.innerWidth < 576) {
		e.preventDefault();
		searchForm.classList.toggle('show');
		searchButtonIcon.classList.toggle('bx-search');
		searchButtonIcon.classList.toggle('bx-x');
	}
});

window.addEventListener('resize', function () {
	if (this.innerWidth > 576) {
		searchForm.classList.remove('show');
		searchButtonIcon.classList.add('bx-search');
		searchButtonIcon.classList.remove('bx-x');
	}
	if (this.innerWidth < 768) {
		sidebar.classList.add('hide');
	}
});

if (window.innerWidth < 768) sidebar.classList.add('hide');

// Dark mode
const switchMode = document.getElementById('switch-mode');
switchMode.addEventListener('change', function () {
	document.body.classList.toggle('dark', this.checked);
});

// Tabs: AL-MAAX SEC / PRI
const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
	btn.addEventListener('click', function () {
		tabBtns.forEach(b => b.classList.remove('active'));
		btn.classList.add('active');
		const target = btn.dataset.tab;
		document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
		document.getElementById('tab-' + target).classList.add('active');
	});
});
