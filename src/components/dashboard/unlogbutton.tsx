import { logoutAction } from "@/actions/user.unlogin.action";

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="bg-red-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-red-700 transition-colors"
      >
        Cerrar Sesión
      </button>
    </form>
  );
}