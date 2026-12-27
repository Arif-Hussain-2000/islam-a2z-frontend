import { useEffect, useState } from "react";

export const ApprovalDashboard = () => {
  const [submissions, setSubmissions] = useState([]);
  const [showPending, setShowPending] = useState(false);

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
    <div className="rounded-xl bg-white p-6 shadow-sm mt-10">
      <h2 className="text-2xl font-bold mb-4 text-[#3d5850]">
        Pendings
      </h2>

      <button
        onClick={() => setShowPending(!showPending)}
        className="bg-[#385d50] text-white px-5 py-3 rounded-lg font-semibold"
      >
        {showPending ? (
    <i className="bi bi-bell-fill text-xl"></i>

) :<div className="relative inline-block">
  <i className="bi bi-bell-fill text-xl text-[#f9bf29]"></i>

  {submissions.length > 0 && (
    <sup className="absolute -top-2 -right-2 bg-[#f0bf29] text-white rounded-full px-1.5 text-xs">
      {submissions.length}
    </sup>
  )}
</div> 
}
      </button>

      {showPending && (
        <div className="mt-5">
          {submissions.length === 0 ? (
            <p>No pending Hadith submissions.</p>
          ) : (
            submissions.map((item) => (
              <div
                key={item._id}
                className="border p-4 mb-4 rounded-lg space-y-3"
              >
                <input
                  type="number"
                  value={item.data.hadithNumber || ""}
                  onChange={(e) =>
                    handleChange(item._id, "hadithNumber", e.target.value)
                  }
                  className="w-full border p-2 rounded"
                  placeholder="Hadith Number"
                />

                <input
                  value={item.data.hadithTitle || ""}
                  onChange={(e) =>
                    handleChange(item._id, "hadithTitle", e.target.value)
                  }
                  className="w-full border p-2 rounded"
                  placeholder="Hadith Title"
                />

                <input
                  value={item.data.citation || ""}
                  onChange={(e) =>
                    handleChange(item._id, "citation", e.target.value)
                  }
                  className="w-full border p-2 rounded"
                  placeholder="Citation"
                />

                <textarea
                  value={item.data.arabic || ""}
                  onChange={(e) =>
                    handleChange(item._id, "arabic", e.target.value)
                  }
                  className="w-full border p-2 rounded"
                  placeholder="Arabic"
                />

                <textarea
                  value={item.data.urdu || ""}
                  onChange={(e) =>
                    handleChange(item._id, "urdu", e.target.value)
                  }
                  className="w-full border p-2 rounded"
                  placeholder="Urdu"
                />

                <textarea
                  value={item.data.english || ""}
                  onChange={(e) =>
                    handleChange(item._id, "english", e.target.value)
                  }
                  className="w-full border p-2 rounded"
                  placeholder="English"
                />

                <textarea
                  value={item.data.roman || ""}
                  onChange={(e) =>
                    handleChange(item._id, "roman", e.target.value)
                  }
                  className="w-full border p-2 rounded"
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
                  className="w-full border p-2 rounded"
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
                  className="w-full border p-2 rounded"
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
                  className="w-full border p-2 rounded"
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
                  className="w-full border p-2 rounded"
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
                  className="w-full border p-2 rounded"
                  placeholder="Explanation Roman"
                />

                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(item._id, item.data)}
                    className="bg-[#f9bf29] text-white px-4 py-2 rounded-xl hover:-translate-y-0.5"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => handleReject(item._id)}
                    className="bg-[#3d5850] text-white px-4 py-2 rounded-xl hover:-translate-y-0.5"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};