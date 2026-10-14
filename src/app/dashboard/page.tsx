import LogoutButton from "@/components/dashboard/unlogbutton"; 

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 text-center w-full max-w-5xl items-center  font-mono text-sm lg:flex">
        <h1 className="text-3xl font-bold underline text-center ">
          Bienvenidos al dashboard de la academia de programación
        </h1>
        <LogoutButton />
      </div>
    </main>
  );
}   