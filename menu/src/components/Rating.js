import { useState } from "react";

function Rating({ itemId }) {
  const [value, setValue] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const token = localStorage.getItem("token");

  const submit = async () => {
    if (!value || !token) return;

    await fetch("http://localhost:5000/api/ratings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token
      },
      body: JSON.stringify({
        menu_item_id: itemId,
        rating: value
      })
    });

    setSubmitted(true);
  };

  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map(n => (
        <span
          key={n}
          onClick={() => setValue(n)}
          style={{
            cursor: "pointer",
            fontSize: "18px",
            color: n <= value ? "#f5a623" : "#ccc"
          }}
        >
          ★
        </span>
      ))}

      <button onClick={submit} disabled={submitted}>
        {submitted ? "✓ Rated" : "Submit"}
      </button>
    </div>
  );
}

export default Rating;