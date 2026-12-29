// First-order ionospheric delay: 40.3 * TEC / f^2, for GPS L1 (1575.42 MHz).
const metresPerTecu = (40.308e16) / (1575.42e6 ** 2);
const $ = (id) => document.getElementById(id);
const tec = $('tec');

function update() {
  const units = Number(tec.value);
  const metres = units * metresPerTecu;
  const text = `${metres.toFixed(1)} m`;
  const state = units < 25 ? 'on a quiet night'
    : units < 70 ? 'on an ordinary day'
    : units < 110 ? 'when the Sun is active'
    : 'in a severe solar storm';
  // Ghost satellite moves away from the receiver along the line of sight.
  const px = metres * 5.5;
  const x = 420 + 0.658 * px;
  const y = 215 - 0.753 * px;

  $('error').textContent = text;
  $('state').textContent = state;
  $('ghost').setAttribute('transform', `translate(${x} ${y}) rotate(41)`);
  $('extra').setAttribute('d', `M420 215L${x} ${y}`);
  $('ghostLabel').setAttribute('y', y - 46);
  $('ghostLabel').setAttribute('x', x);
  $('layer').setAttribute('opacity', 0.15 + units / 170);
  $('layer').setAttribute('stroke-width', 40 + units * 0.4);
  tec.setAttribute('aria-valuetext', `${text} of extra distance, ${state}`);
}

$('control').hidden = false;
tec.addEventListener('input', update);
update();
