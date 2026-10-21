import Link from "next/link";


export default  function Home() {
  
return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 text-center w-full max-w-5xl items-center  font-mono text-sm lg:flex">
        <h1 className="text-3xl font-bold underline text-center ">
          Bienvenidos a  la  academia de programación
        </h1>
      </div>
      <Link className="text-blue-500 hover:text-blue-700" href="/users">Ver usuarios y su gestión</Link>
    </main>
  );

}
