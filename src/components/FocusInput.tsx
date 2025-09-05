import { useRef } from 'react';

function FocusInput() {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div>
      <input ref={inputRef} placeholder='Type here...' />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
}

export default FocusInput;
