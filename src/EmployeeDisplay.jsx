export default function EmployeeDisplay({ age, experience }) {
    return(
        <div>
            <h3>Employee Details</h3>
            <p>Age: { age ? `${age.y} years, ${age.m} months, ${age.d} days` : "N/A" }</p>
            <p>Experience: { experience ? `${experience.y} years, ${experience.m} months, ${experience.d} days` : "N/A" }</p>
        </div>
    );
}