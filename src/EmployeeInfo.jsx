import { useMemo } from "react";
import EmployeeDisplay from "./EmployeeDisplay";

export default function EmployeeInfo({ dob, doj }) {
    const age = useMemo(() => {
        if(!dob) return "";
        const birth = new Date(dob);
        const today = new Date();

        let y = today.getFullYear() -birth.getFullYear();
        let m = today.getMonth() - birth.getMonth();
        let d = today.getDate() - birth.getDate();

        if(d<0){
            m--;
            d += new Date(today.getFullYear(), today.getMonth(),0).getDate();
          }
        if(m<0){
            y--;
            m+=12;
          }
return {y, m, d};
    }, [dob]);

    const experience = useMemo(() => {
        if(!doj) return "";
        const join = new Date(doj);
        const today = new Date();
        let y = today.getFullYear() - join.getFullYear();
        let m = today.getMonth() - join.getMonth();
        let d = today.getDate() - join.getDate();

        if(d<0){
            m--;
            d += new Date(today.getFullYear(), today.getMonth(),0).getDate();
          }
        if(m<0){
            y--;
            m+=12;
          }
return {y, m, d};
    }, [doj]);
    return (
   
    <EmployeeDisplay age={age} experience={experience} />
  );
}