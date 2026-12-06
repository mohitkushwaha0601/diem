const mottos = [
  'Set the pace. Mind the team.',
  'Know your brief. Know your people.',
  'Keep your word on the quiet days.',
  'Share the load on the long march.',
  'Be the calm voice on watch.',
  'Check your kit. Check on your mate.',
  'Listen first. Give clear orders.',
  'When the pace slows, count everyone in.'
];
document.querySelector('.mast-motto').textContent =
  mottos[Math.floor(Math.random() * mottos.length)];
