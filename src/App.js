import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";

function App() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");

  // Add new booking
  const addBooking = (name, seat) => {
    const newBooking = { id: Date.now(), name, seat };
    setBookings((prev) => [...prev, newBooking]);
  };

  // Filter bookings based on search
  const filteredBookings = bookings.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-xl">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-4">Booking App</h1>

        {/* Total Bookings */}
        <p className="text-lg text-center mb-4">
          Total Bookings: <span className="font-semibold">{bookings.length}</span>
        </p>

        {/* Search */}
        <SearchBar search={search} setSearch={setSearch} />

        {/* Form */}
        <BookingForm onAdd={addBooking} />

        {/* List */}
        <BookingList bookings={filteredBookings} />
      </div>
    </div>
  );
}

export default App;
