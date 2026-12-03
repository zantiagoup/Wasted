// One icon from the sprite in index.html. <Icon name="pin" /> draws #i-pin.
export default function Icon({ name, large }) {
  let className = 'w-i';
  if (large) {
    className = 'w-i w-i--lg';
  }
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={'#i-' + name} />
    </svg>
  );
}
