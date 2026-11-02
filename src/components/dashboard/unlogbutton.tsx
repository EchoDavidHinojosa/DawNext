import { logoutAction } from "@/actions/user/user.unlogin.action";
import { Button } from "@/components/ui/button"; 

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