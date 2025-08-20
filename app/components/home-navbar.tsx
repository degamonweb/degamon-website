import { Button } from "./ui/button";
import { HamburgerIcon } from "@phosphor-icons/react";

export default function HomeNavbar() {
  return (
    <div className="navbar-section">
      <div className="navbar-left-side">
        <Button className="navbar-btn">
          <HamburgerIcon />
        </Button>
      </div>
      <div className="navbar-right-side"></div>
    </div>
  );
}
