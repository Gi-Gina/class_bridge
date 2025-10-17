import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  Button,
} from "@heroui/react";

export const AcmeLogo = () => {
  return (
    <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
      <path
        clipRule="evenodd"
        d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
};

export default function Navigation() {
  return (
    <div>
      <nav className="w-screen sticky">
        <Navbar isBordered>
          <NavbarBrand className="w-1/3 flex justify-center">
            <AcmeLogo />
            <p className="font-bold text-inherit">ClassBridge</p>
          </NavbarBrand> 
          <NavbarContent className="w-1/3" justify="center">
            <NavbarItem className="w-1/3 flex justify-center">
              <Link color="foreground" href="#">
               Home
              </Link>
            </NavbarItem>
            <NavbarItem className="w-1/3 flex justify-center">
              <Link color="foreground" href="#">
                Services
              </Link>
            </NavbarItem>
            <NavbarItem className="w-1/3 flex justify-center">
              <Link color="foreground" href="#">
                About us
              </Link>
            </NavbarItem>
          </NavbarContent>
          <NavbarContent className="w-1/3">
            <NavbarItem className="w-2/5 flex justify-end">
              <Button>
                Login
              </Button>
            </NavbarItem>
            <NavbarItem className="w-3/5 flex justify-start">
              <Button>
                Sign Up
              </Button>
            </NavbarItem>
          </NavbarContent>
        </Navbar>
      </nav>
    </div>
  );
}
