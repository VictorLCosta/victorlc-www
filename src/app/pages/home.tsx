export default function Home() {
  return (
    <>
      <section className="pt-10 grid grid-cols-12 grid-rows-12 h-svh">
        <h2 className="col-span-9 bg-blue-500 tracking-wider text-6xl">
          CREATIVE ENGINEER
        </h2>
        <div className="col-span-3 row-span-4 bg-red-500">PHOTO GOES HERE</div>
        <div>ABOUT GOES HERE</div>
        <div className="col-start-10 col-span-3 bg-green-500">STACK GOES HERE</div>
        <div className="bg-yellow-500 col-span-12"></div>
      </section>
    </>
  );
}
