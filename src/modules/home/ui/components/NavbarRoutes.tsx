import { navbarRoutes } from "./navbar-routes";
import NavbarRoute from "./NavbarRoute";

function NavbarRoutes() {
  return (
    <ul className="flex flex-1 justify-center gap-x-7">
      {navbarRoutes.map((route) => (
        <li key={route.name} className="">
          <NavbarRoute name={route.name} path={route.path} />
        </li>
      ))}
    </ul>
  );
}
export default NavbarRoutes;
