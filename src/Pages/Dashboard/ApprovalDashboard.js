import { useEffect, useState } from "react";

export const ApprovalDashboard = () => {
  const [submissions, setSubmissions] = useState([]);
  const [showPending, setShowPending] = useState(false);
  const [openSubmission, setOpenSubmission] = useState(null);

  const fetchSubmissions = async () => {
    try {
      const token = sessionStorage.getItem("adminToken");

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/submissions/hadiths`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (response.ok) {
        setSubmissions(data);
      }
    } catch (error) {
      console.log("Submissions fetch error:", error);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const handleApprove = async (id, data) => {
    try {
      const token = sessionStorage.getItem("adminToken");

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/submissions/hadith/${id}/approve`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(data),
        },
      );

      const result = await response.json();

      if (response.ok) {
        alert("Hadith approved successfully");
        setOpenSubmission(null);
        fetchSubmissions();
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleReject = async (id) => {
    try {
      const token = sessionStorage.getItem("adminToken");

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/submissions/hadith/${id}/reject`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const result = await response.json();

      if (response.ok) {
        alert("Hadith rejected successfully");
        setOpenSubmission(null);
        fetchSubmissions();
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (id, field, value) => {
    setSubmissions((prev) =>
      prev.map((item) =>
        item._id === id
          ? {
              ...item,
              data: {
                ...item.data,
                [field]: value,
              },
            }
          : item,
      ),
    );
  };

  return (
    <div className="mt-10 rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-2xl font-bold text-[#3d5850]">Pendings</h2>

      <button
        onClick={() => setShowPending(!showPending)}
        className="rounded-lg bg-[#385d50] px-5 py-3 font-semibold text-white"
      >
        {showPending ? (
          <i className="bi bi-bell-fill text-xl"></i>
        ) : (
          <div className="relative inline-block">
            <i className="bi bi-bell-fill text-xl text-[#f9bf29]"></i>

            {submissions.length > 0 && (
              <sup className="absolute -right-2 -top-2 rounded-full bg-[#f0bf29] px-1.5 text-xs text-white">
                {submissions.length}
              </sup>
            )}
          </div>
        )}
      </button>

      {showPending && (
        <div className="mt-5">
          {submissions.length === 0 ? (
            <p>No pending Hadith submissions.</p>
          ) : (
            submissions.map((item) => (
              <div key={item._id} className="mb-4 rounded-lg border p-4">
                {/* Submission Header */}
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold urdu-text text-[#385d50]">
                      {item.data.hadithTitle || "Untitled Hadith"}
                    </h3>

                    <p className="text-sm text-gray-500">
                      Hadith No: {item.data.hadithNumber}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      setOpenSubmission(
                        openSubmission === item._id ? null : item._id,
                      )
                    }
                    className="rounded-lg bg-[#f9bf29] px-4 py-2 text-black"
                  >
                    {openSubmission === item._id ? "x" : "Review"}
                  </button>
                </div>

                {/* Editable Approval Form */}
                {openSubmission === item._id && (
                  <div className="mt-4 space-y-3">
                    <input
                      type="number"
                      value={item.data.hadithNumber || ""}
                      onChange={(e) =>
                        handleChange(item._id, "hadithNumber", e.target.value)
                      }
                      className="w-full rounded border p-2"
                      placeholder="Hadith Number"
                    />

                    <input
                      value={item.data.hadithTitle || ""}
                      onChange={(e) =>
                        handleChange(item._id, "hadithTitle", e.target.value)
                      }
                      className="w-full rounded border p-2"
                      placeholder="Hadith Title"
                    />

                    <input
                      value={item.data.citation || ""}
                      onChange={(e) =>
                        handleChange(item._id, "citation", e.target.value)
                      }
                      className="w-full rounded border p-2"
                      placeholder="Citation"
                    />

                    <textarea
                      value={item.data.arabic || ""}
                      onChange={(e) =>
                        handleChange(item._id, "arabic", e.target.value)
                      }
                      className="w-full rounded border p-2"
                      placeholder="Arabic"
                    />

                    <textarea
                      value={item.data.urdu || ""}
                      onChange={(e) =>
                        handleChange(item._id, "urdu", e.target.value)
                      }
                      className="w-full rounded border p-2"
                      placeholder="Urdu"
                    />

                    <textarea
                      value={item.data.english || ""}
                      onChange={(e) =>
                        handleChange(item._id, "english", e.target.value)
                      }
                      className="w-full rounded border p-2"
                      placeholder="English"
                    />

                    <textarea
                      value={item.data.roman || ""}
                      onChange={(e) =>
                        handleChange(item._id, "roman", e.target.value)
                      }
                      className="w-full rounded border p-2"
                      placeholder="Roman"
                    />

                    <textarea
                      value={item.data.narrator?.urdu || ""}
                      onChange={(e) =>
                        handleChange(item._id, "narrator", {
                          ...item.data.narrator,
                          urdu: e.target.value,
                        })
                      }
                      className="w-full rounded border p-2"
                      placeholder="Narrator Urdu"
                    />

                    <textarea
                      value={item.data.narrator?.english || ""}
                      onChange={(e) =>
                        handleChange(item._id, "narrator", {
                          ...item.data.narrator,
                          english: e.target.value,
                        })
                      }
                      className="w-full rounded border p-2"
                      placeholder="Narrator English"
                    />

                    <textarea
                      value={item.data.explanation?.urdu || ""}
                      onChange={(e) =>
                        handleChange(item._id, "explanation", {
                          ...item.data.explanation,
                          urdu: e.target.value,
                        })
                      }
                      className="w-full rounded border p-2"
                      placeholder="Explanation Urdu"
                    />

                    <textarea
                      value={item.data.explanation?.english || ""}
                      onChange={(e) =>
                        handleChange(item._id, "explanation", {
                          ...item.data.explanation,
                          english: e.target.value,
                        })
                      }
                      className="w-full rounded border p-2"
                      placeholder="Explanation English"
                    />

                    <textarea
                      value={item.data.explanation?.roman || ""}
                      onChange={(e) =>
                        handleChange(item._id, "explanation", {
                          ...item.data.explanation,
                          roman: e.target.value,
                        })
                      }
                      className="w-full rounded border p-2"
                      placeholder="Explanation Roman"
                    />

                    {/* Approve / Reject */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleApprove(item._id, item.data)}
                        className="rounded-xl bg-[#f9bf29] px-4 py-2 text-white hover:-translate-y-0.5"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => handleReject(item._id)}
                        className="rounded-xl bg-[#3d5850] px-4 py-2 text-white hover:-translate-y-0.5"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
