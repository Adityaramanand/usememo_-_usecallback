import { UserContext } from "./UserContext";
import { useContext } from "react";
import EmployeeInfo from "./EmployeeInfo";

export default function EmployeeInput() {
  const { dob, doj, updateDob, updateDoj } = useContext(UserContext);

    return (
       <div className="d-flex flex-column align-items-center mt-4">
  <div className="card p-4 shadow-sm border-10" style={{ width: "320px" }}>
    <h3 className="text-center mb-3">Employee Details</h3>

    <div className="mb-3">
      <label className="form-label">Date of Birth (DOB)</label>
      <input
        type="date"
        className="form-control"
        value={dob}
        onChange={(e) => updateDob(e.target.value)}
      />
    </div>

    <div className="mb-3">
      <label className="form-label">Date of Joining (DOJ)</label>
      <input
        type="date"
        className="form-control"
        value={doj}
        onChange={(e) => updateDoj(e.target.value)}
      />
    </div>

    {/* Prop drilling */}
    <EmployeeInfo dob={dob} doj={doj} />
  </div>
</div>

   ) }