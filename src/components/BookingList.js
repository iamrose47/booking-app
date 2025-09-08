import React from "react";

const BookingList = ({ bookings }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Bookings List</h2>
      {bookings.length === 0 ? (
        <p className="text-gray-500">No bookings yet</p>
      ) : (
        <ul className="space-y-2">
          {bookings.map((b) => (
            <li
              key={b.id}
              className="p-2 border rounded flex justify-between bg-gray-50"
            >
              <span>{b.name}</span>
              <span className="font-medium">Seat: {b.seat}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default BookingList;
