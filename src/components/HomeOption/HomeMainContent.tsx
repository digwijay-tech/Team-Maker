import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import { toast } from "react-toastify";

const HomeMainContent = () => {
  const handleToseCoin = () => {
    toast.warn("Coming Soon");
  };
  const navigate = useNavigate();
  return (
    <div className="bg-[#f6f5ec] flex w-full align-middle m-8 rounded-3xl p-3 flex-col gap-2.5">
      <Button onClick={() => navigate("quickteam")}> Quick Team</Button>
      <Button onClick={() => alert("This Feature is Not Available Now")}>
        {" "}
        Random Select
      </Button>
      <Button onClick={handleToseCoin}> Tose a coin </Button>
    </div>
  );
};

export default HomeMainContent;
