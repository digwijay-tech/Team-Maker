import { Link } from "react-router-dom";
import { HeartIcon } from "../../assets/svg/HeartIcon";

const Footer = () => {
  return (
    <footer className="bg-[#f6f5ec] border-t border-t-[#895d99] p-2 fixed bottom-0 right-0 left-0">
      <div className=" grid grid-rows-1">
        <div className="flex flex-col ">
          <Link
            to="/"
            className="flex flex-col justify-center gap-1 font-medium text-[#895d99] p-1.5"
          >
            <img
              src="/team-maker-logo.png"
              alt="Team Maker Logo"
              className="h-8 w-8"
            />
            <h2 className="text-[10px]">TEAM MAKER</h2>
          </Link>

          <div className="pt-3.5 text-[14px] text-[#63b492]">
            <ul>
              <li className="p-1.5 cursor-pointer">
                {" "}
                <Link to="/aboutus">About Us</Link>{" "}
              </li>
              <li className="p-1.5">
                {" "}
                <Link to="/aboutus">Terms & Condition</Link>{" "}
              </li>
              <li className="p-1.5">
                {" "}
                <Link to="/aboutus">Privacy Policy</Link>
              </li>
              <li className="p-1.5">
                {" "}
                <Link to="/aboutus">Contact Us</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-3.5 pt-2 flex justify-center border-t border-t-[#895d99]">
        <a href="" className=" flex gap-0.5 items-center">
          <div className="text-[12px] text-[#895d99] flex font-bold">
             <span className="me-0.5 tracking-wide">Made With </span> <HeartIcon />  <span className="ms-0.5 tracking-wide">India</span> 
          </div>{" "}
        </a>
      </div>
    </footer>
  );
};

export default Footer;
