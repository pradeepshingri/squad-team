// Small JavaScript: it only moves the members and updates the box.

const members = document.querySelectorAll('.member');   // the 4 people
const pagerButtons = document.querySelectorAll('.pager button');
let active = 0;                                          // 0 = first member

// Class name for each position: 0 = center, 1 = right, -1 = left, -2 = far left
const positions = { '0': 'center', '1': 'right_', '-1': 'left_', '-2': 'far' };

function show(number) {
  active = (number + members.length) % members.length;  // loop around

  members.forEach(function (member, i) {
    const offset = ((i - active + 6) % 4) - 2;          // -2, -1, 0 or 1
    member.className = 'member ' + positions[offset];
  });

  // Fill the right box from the data-... values in index.html
  const info = members[active].dataset;
  document.getElementById('name').textContent = info.name;
  document.getElementById('role').textContent = info.role;
  document.getElementById('tagline').textContent = info.tagline;
  document.getElementById('bioBtn').href = info.biodata;
  document.getElementById('portBtn').href = info.portfolio;
  document.getElementById('current').textContent = '0' + (active + 1) + ' — ' + info.name;

  pagerButtons.forEach(function (b, i) { b.classList.toggle('on', i === active); });
}

// Click a member: side member -> move to center, center member -> open biodata
members.forEach(function (member, i) {
  member.addEventListener('click', function () {
    if (i === active) {
      window.open(member.dataset.biodata, '_blank');
    } else {
      show(i);
    }
  });
});

// Number buttons, arrow buttons and keyboard arrows
pagerButtons.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
document.getElementById('prev').addEventListener('click', function () { show(active - 1); });
document.getElementById('next').addEventListener('click', function () { show(active + 1); });
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') show(active - 1);
  if (e.key === 'ArrowRight') show(active + 1);
});

show(0);   // start with the first member
