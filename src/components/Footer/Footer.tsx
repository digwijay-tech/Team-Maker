import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#f6f5ec]  p-2">
      <div className=" grid grid-cols-2">
        <div className="flex flex-col">
          <Link
            to="/"
            className="flex flex-col justify-center gap-1 font-medium text-[#895d99]"
          >
            <img
              src="/team-maker-logo.png"
              alt="Team Maker Logo"
              className="h-8 w-8"
            />
            <h2 className="text-[10px]">TEAM MAKER</h2>
          </Link>

          <div className="pt-3.5 text-[12px] text-[#63b492]">
            <ul>
                <li> Terms and Condition</li>
                <li>Policy</li>
                <li>Contact Us</li>
            </ul>
          </div>
        </div>
        <div>
            <h4>Contribute to Team Maker</h4>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
