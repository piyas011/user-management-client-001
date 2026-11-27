import React, { Suspense } from "react";
import AllUsers from "../../components/AllUsers";

//
const usersPromise = async () => {
  const res = await fetch("http://localhost:5000/users");
  return res.json();
};

const UsersPage = () => {
  //

  return (
    <div>
      <Suspense fallback={<p>Loading...</p>}>
        <AllUsers usersProps={usersPromise} />
      </Suspense>
    </div>
  );
};

export default UsersPage;
