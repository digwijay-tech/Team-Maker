import { useLocation } from "react-router-dom";

const TeamsDisplay = () => {
  const random = Math.floor(Math.random() * 10) + 1;
  const teamArrayLocation = useLocation();
  const membersList = (teamArrayLocation.state?.MembersList as String[]) || [];
  console.log(membersList);

  return (
    <div>
      {membersList.map((names, index) => {
        return <div key={index}>{names}</div>;
      })}
    </div>
  );
};

export default TeamsDisplay;
