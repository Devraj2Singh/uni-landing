import React from "react";

const Modal = ({ onClose, data }) => {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close" onClick={onClose}>✕</button>
        <h2>Course-wise Fees</h2>

        {/* Case 1: No data yet → show loading */}
        {!data ? (
          <p>Loading...</p>
        ) : data.error ? (
          /* Case 2: Error from API */
          <p style={{ color: "red" }}>{data.error}</p>
        ) : !data.courses ? (
          /* Case 3: Data exists but no courses array */
          <p>No course data found.</p>
        ) : (
          /* Case 4: Data and courses available */
          <div>
            <h3>{data.university}</h3>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>
                    Course
                  </th>
                  <th style={{ textAlign: "left", padding: "8px", borderBottom: "1px solid #ddd" }}>
                    Fees
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.courses.map((course, i) => (
                  <tr key={i}>
                    <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
                      {course.name}
                    </td>
                    <td style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
                      {course.fees}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
