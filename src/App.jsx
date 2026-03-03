import React from "react";

const subjects = [
  { name: "Mathematics", attendance: 82 },
  { name: "Physics", attendance: 68 },
  { name: "Chemistry", attendance: 55 },
  { name: "English", attendance: 78 },
  { name: "Computer Networks", attendance: 72 },
];

const getColorClass = (attendance) => {
  if (attendance > 75) return "bg-green-500 text-white";
  if (attendance >= 60) return "bg-yellow-400 text-black";
  return "bg-red-500 text-white";
};

const AttendanceDashboard = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navigation Bar */}
      <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Student Attendance Dashboard</h1>
        <div className="text-right">
          <p>
            <span className="font-semibold">Name:</span> P.Chaithu
          </p>
          <p>
            <span className="font-semibold">Register No:</span> 2500030104
          </p>
          <p>
            <span className="font-semibold">Department:</span> Computer Science
          </p>
        </div>
      </nav>

      {/* Content Section */}
      <main className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className={`${getColorClass(
              subject.attendance
            )} rounded-lg shadow-md p-6`}
          >
            <h2 className="text-lg font-semibold">{subject.name}</h2>
            <p className="text-2xl font-bold">{subject.attendance}%</p>
            <p>
              {subject.attendance > 75
                ? "Attendance above 75%"
                : subject.attendance >= 60
                ? "Attendance between 60–75%"
                : "Attendance below 60%"}
            </p>
          </div>
        ))}
      </main>
    </div>
  );
};

export default AttendanceDashboard;