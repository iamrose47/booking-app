import React, { useState } from "react";

const BookingForm = ({ onAdd }) => {
  const [name, setName] = useState("");
  const [seat, setSeat] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !seat) return alert("Please fill all fields");
    onAdd(name, seat);
    setName("");
    setSeat("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded bg-gray-50">
      <div className="mb-3">
        <label className="block font-medium mb-1">Name</label>
        <input
          type="text"
          className="w-full p-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />
      </div>

      <div className="mb-3">
        <label className="block font-medium mb-1">Seat Number</label>
        <input
          type="number"
          className="w-full p-2 border rounded"
          value={seat}
          onChange={(e) => setSeat(e.target.value)}
          placeholder="Enter seat number"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full"
      >
        Add Booking
      </button>
    </form>
  );
};

export default BookingForm;
