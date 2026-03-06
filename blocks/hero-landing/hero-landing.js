export default function decorate(block) {
  if (!block.querySelector(':scope > div:first-child picture, :scope > div:first-child img')) {
    block.classList.add('no-image');
  }

  // Decorate CTA links as buttons and group them
  const textRow = block.querySelector(':scope > div:last-child > div');
  if (textRow) {
    const buttonWrappers = [];
    textRow.querySelectorAll(':scope > p > a[href]:only-child').forEach((a, i) => {
      const p = a.closest('p');
      if (p.textContent.trim() !== a.textContent.trim()) return;
      p.classList.add('button-wrapper');
      a.classList.add('button');
      a.classList.add(i === 0 ? 'primary' : 'secondary');
      buttonWrappers.push(p);
    });

    // Group button wrappers into a button-group div
    if (buttonWrappers.length > 1) {
      const group = document.createElement('div');
      group.className = 'button-group';
      buttonWrappers[0].before(group);
      buttonWrappers.forEach((p) => group.appendChild(p));
    }
  }
}
