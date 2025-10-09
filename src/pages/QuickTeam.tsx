import { useState } from "react";
import Button from "../components/Button/Button";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/Navbar/Navbar";

const QuickTeam = () => {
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
  const handleDeleteButton = (index: number) => {
    setMembersList(MembersList.filter((_, i) => i !== index));
  }
  return (
    <>
      <Navbar />
      <div className="h-svh ">
        <div className="m-2">
          <h1 className="text-center text-2xl font-bold text-[#895d99]">
            Quick Team{" "}
          </h1>
        </div>
        <div className="px-4 flex flex-col">
          <div className="flex justify-center">
            <input
              value={InputValue}
              type="text"
              className="border rounded-2xl border-[#63b492] px-2 py-1"
              onChange={handleOnChange}
              placeholder="Enter The Members Name"
            />
            <Button
              onClick={handleAddMembers}
              className="bg-[#895d99] px-5 py-1 rounded-2xl ms-2 text-amber-50"
            >
              +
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
            <tbody >
              {
                MembersList.length===0 ?(
                  <tr >
                    <td className="text-center pt-1 text-gray-400">No data found</td>
                  </tr>
                ):
              
              (MembersList.map((member, index) => (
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
                    <Button className="bg-red-600 text-white px-1.5 py-1 rounded" onClick={()=>handleDeleteButton(index)}>Delete</Button>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default QuickTeam;
