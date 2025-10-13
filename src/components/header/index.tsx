function getRandomInt(min: number, max: number) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export default function Header() {
  const session = String(getRandomInt(1, 1000)).padStart(4, "0");

  return (
    <header className="w-svw fixed top-0 bottom-auto border-b border-b-white z-50">
      <nav className="flex justify-between items-center">
        <h1 className="uppercase">VICTOR CORP TERMINAL - USER: [FOUNDER] - SESSION #{session}</h1>
        <button className="button !border-l border-l-white">seccure comms</button>
      </nav>
    </header>
  );
}
