const choices = document.querySelector('.choices');
const panels = [...document.querySelectorAll('#features article')];

function selectPanel(selected) {
  panels.forEach((panel, index) => {
    panel.hidden = panel !== selected;
    choices.children[index].setAttribute('aria-pressed', String(panel === selected));
  });
}

for (const panel of panels) {
  const button = document.createElement('button');
  button.textContent = panel.dataset.label;
  button.setAttribute('aria-controls', panel.id);
  button.addEventListener('click', () => selectPanel(panel));
  choices.append(button);
}

selectPanel(panels[0]);
choices.hidden = false;

const dialog = document.querySelector('dialog');
const image = dialog.querySelector('img');
for (const link of document.querySelectorAll('.shot, .expand')) {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const preview = link.querySelector('img') ?? link.closest('article').querySelector('img');
    image.alt = preview.alt;
    image.src = link.href;
    dialog.showModal();
  });
}

dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
