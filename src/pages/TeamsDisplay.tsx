import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Button from "../components/Button/Button";

const TeamsDisplay = () => {
  const [TeamA, setTeamA] = useState<String[]>([])
  const [TeamB, setTeamB] = useState<String[]>([])
  const navigate =useNavigate()
  let currentArray: "TeamA" | "TeamB" = "TeamA";
  const teamArrayLocation = useLocation();
  const membersList = (teamArrayLocation.state?.MembersList as String[]) || [];

  useEffect(() => {
    const tempA: String[] = [];
    const tempB: String[] = [];
    let updatedList: String[] = membersList;
    for (let i = 0; i < membersList.length; i++) {
      const random:number = Math.floor(Math.random() * updatedList.length);
      const member:String = updatedList[random];
      if (currentArray === "TeamA") {
        currentArray = "TeamB";
        tempA.push(member);
      } else {
        currentArray = "TeamA";
        tempB.push(member);
      }
      updatedList = updatedList.filter((_, index) => index !== random);      
    }
    setTeamA(tempA)
    setTeamB(tempB)
  }, []);

  return (
    <div>
      <Navbar/>
      <div className="mt-2 px-3.5">
        <div className="flex w-full flex-col gap-4">
          <table className="w-full">
            <tr >
              <th className="text-center  bg-[#63b492] text-white" colSpan={2}>Team A</th>
            </tr>
            <tr className="bg-gray-300 text-[12px]">
              <th>#</th>
              <th>Members</th>
            </tr>
            {
              TeamA.map((name,i)=>{
                return <tr key={i} className="text-center">
                  <td className="border-x border-x-gray-400 text-[12px] border-b border-b-gray-400">{i+1}</td>
                  <td className="font-medium border-r border-r-gray-400 border-b border-b-gray-400">{name}</td>
                </tr>
              })
            }
          </table>
          <table className="w-full ">
            <tr >
              <th className="text-center  bg-[#895d99] text-white" colSpan={2}>Team B</th>
            </tr>
            <tr className="bg-gray-300 text-[12px]">
              <th>#</th>
              <th>Members</th>
            </tr>
            {
              TeamB.map((name,i)=>{
                return <tr key={i} className="text-center">
                  <td className="border-x border-x-gray-400 text-[12px] border-b border-b-gray-400">{i+1}</td>
                  <td className="font-medium border-r border-r-gray-400 border-b border-b-gray-400">{name}</td>
                </tr>
              })
            }
          </table>
        </div>
        <Button className="mt-5 border rounded-2xl px-1.5 py-0.5 " onClick={()=>navigate('/quickteam')}>Make another team</Button>
      </div>
      </div>
  );
};

export default TeamsDisplay;
