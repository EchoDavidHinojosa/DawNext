import { logoutAction } from "@/actions/user.unlogin.action";
import { Button } from "@/components/ui/button"; // Ajusta la ruta según dónde hayas guardado tu nuevo botón

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <Button 
        type="submit" 
        size="lg"
        variant="destructive">
        Cerrar Sesión
      </Button>
    </form>
  );
}