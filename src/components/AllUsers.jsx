import React, { use } from "react";

const AllUsers = ({ usersProps }) => {
  const users = use(usersProps());
  return (
    <div className="p-5">
      <h1>All Users Page</h1>
      <div className="flex gap-5">
        {users.map((user, id) => (
          <div className="border p-2 rounded-[10px]" key={id}>
            <p> Name :{user.name}</p>
            <p> Email :{user.email}</p>
            <p> Age :{user.age}</p>
            <p> City :{user.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllUsers;
