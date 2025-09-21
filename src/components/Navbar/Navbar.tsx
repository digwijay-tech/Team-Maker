
import { MenuIcon } from "../../assets/svg/MenuIcon";

const Navbar = () => {
  return (
    <nav className="bg-[#f6f5ec] p-2 flex justify-between ">
      <div className="flex flex-rowjustify-center items-center gap-1 font-medium text-[#895d99]">
        <img
        src="/team-maker-logo.png"
        alt="Team Maker Logo"
        className="h-11 w-11"
      />
      <h2>TEAM MAKER</h2>
      </div>
      

      <div className="flex items-center pe-1">
        <MenuIcon />
      </div>
    </nav>
  );
};

export default Navbar;
