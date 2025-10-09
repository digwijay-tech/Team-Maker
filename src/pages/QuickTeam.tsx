import { useState } from "react";
import Button from "../components/Button/Button";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/Navbar/Navbar";
import { useNavigate } from "react-router-dom";

const QuickTeam = () => {
  const navigate = useNavigate()
  const [InputValue, setInputValue] = useState("");
  const [MembersList, setMembersList] = useState<string[]>([]);
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleAddMembers = () => {
    if (InputValue.trim() === "") return;
    setMembersList([...MembersList, InputValue]);
    setInputValue("");
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleAddMembers();
    }
  };
  const handleDeleteButton = (index: number) => {
    setMembersList(MembersList.filter((_, i) => i !== index));
  };
  const handleSubmitButton = () => {
    navigate("/teams" , {state :{MembersList}})
  };
  return (
    <>
      <Navbar />
      <div className="min-h-20 px-4">
        <div className="my-5">
          <h1 className="text-center text-2xl font-bold text-[#895d99]">
            Quick Team{" "}
          </h1>
        </div>
        <div className=" flex flex-col min-h-[26rem]">
          <div className="flex justify-between mb-5">
            <input
              value={InputValue}
              type="text"
              className="border rounded-2xl border-[#63b492] px-2 py-1 placeholder-gray-400"
              onChange={handleOnChange}
              onKeyDown={handleKeyDown}
              placeholder="Enter members name ... "
            />
            <Button
              onClick={handleAddMembers}
              className="bg-[#895d99] px-5 py-1 rounded-2xl ms-2 text-amber-50"
            >
              +
            </Button>
            
            <Button
              onClick={handleSubmitButton}
              className={`bg-[#63b492] px-5 py-1 rounded-2xl ms-2 text-amber-50 disabled:opacity-50 `}
              disabled={MembersList.length === 0}
            >
              ✔️
            </Button>
          </div>
          <table className="min-w-full  rounded-md overflow-hidden mt-4">
            <thead>
              <tr className="bg-gray-100">
                <th
                  className=" text-gray-700 font-semibold px-4 py-2 text-center"
                  colSpan={3}
                >
                  Members
                </th>
              </tr>
            </thead>
            <tbody>
              {MembersList.length === 0 ? (
                <tr>
                  <td className="text-center pt-1 text-gray-400">
                    No Data Found
                  </td>
                </tr>
              ) : (
                MembersList.map((member, index) => (
                  <tr
                    key={index}
                    className="bg-white hover:bg-gray-50 transition border-t border-gray-200"
                  >
                    <td className="px-4 py-2 text-sm text-gray-800 text-center w-1/12">
                      {index + 1}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-800 w-7/12 font-medium">
                      {member}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-800 w-4/12 space-x-2">
                      <Button
                        className="bg-red-600 text-white px-1.5 py-1 rounded"
                        onClick={() => handleDeleteButton(index)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default QuickTeam;
