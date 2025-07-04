import { Link } from "react-router-dom";

export const links = [
  { name: "Discover", href: "/discover" },
  // { name: "Pricing", href: "/pricing" },
  // { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
  // { name: "History", href: "/ticket-history" },
];

const NavLinks = () => {
  // const role = useRegisterStore((state) => state.register?.role);
  // const location = useLocation();
  // const pathname = location?.pathname;
  return (
    <>
      {links.map((link) => {
        return (
          <li key={link.name} className="">
            <Link
              className="relative"
              //  reloadDocument
              to={link.href}
            >
              <p
                className=''
               
              >
                {link.name}
              </p>
            </Link>
          </li>
        );
      })}
    </>
  );
};

export default NavLinks;
