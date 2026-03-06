import { useState,useCallback } from "react";
import { UserContext } from "./UserContext";
import EmployeeInput from "./EmployeeInput";

export default function App() {
  const [dob, setDob] = useState("");
  const [doj, setDoj] = useState("");

  const updateDob = useCallback((value) => {
    setDob(value);
  }, []);

  const updateDoj = useCallback((value) => {
    setDoj(value);
  }, []);


return (
    <UserContext.Provider value={{ dob, doj, updateDob, updateDoj }}>
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
  <h2
    style={{
      display: "inline-block",
      backgroundColor: "#0d6efd",
      color: "white",
      padding: "10px 20px",
      borderRadius: "6px",
    }}
  >
    Experience and Age Calculator
  </h2>
</div>
<EmployeeInput/>
    </UserContext.Provider>
  );

  }