// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { getAllAccounts } from "../feature/followingAccounts/followingAccountSlice";
// import FollowerAccountItem from "./FollowerAccountItem";

// function AllAccounts() {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const storeFollowerAccounts = useSelector(
//     (state) => state.followingAccountReducer.followerAccounts
//   );

//   useEffect(() => {
//     if (localStorage.getItem("psnToken") === null) {
//       navigate("/unauthorized");
//     }
//     dispatch(getAllAccounts());
//   }, []);

//   return (
//     <div>
//       <h1>List of User Accounts</h1>
//       {storeFollowerAccounts ? (
//         storeFollowerAccounts.map((followerAccount) => {
//           return (
//             <FollowerAccountItem
//               key={followerAccount.id}
//               id={followerAccount.id}
//               firstName={followerAccount.firstName}
//               lastName={followerAccount.lastName}
//             />
//           );
//         })
//       ) : (
//         <span></span>
//       )}
//     </div>
//   );
// }

// export default AllAccounts;

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getAllAccounts } from "../feature/followingAccounts/followingAccountSlice";
import FollowerAccountItem from "./FollowerAccountItem";

function AllAccounts() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");

  const storeFollowerAccounts = useSelector(
    (state) => state.followingAccountReducer.followerAccounts
  );

  useEffect(() => {
    if (localStorage.getItem("psnToken") === null) {
      navigate("/unauthorized");
    }
    dispatch(getAllAccounts());
  }, []);

  const filteredAccounts = storeFollowerAccounts?.filter((account) => {
    const fullName = `${account.firstName} ${account.lastName}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  return (
    <div>
      <h1>Search User Accounts</h1>
      <input
        type="text"
        placeholder="Search by name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "8px", marginBottom: "16px", width: "300px" }}
      />

      {filteredAccounts && filteredAccounts.length > 0 ? (
        filteredAccounts.map((followerAccount) => (
          <FollowerAccountItem
            key={followerAccount.id}
            id={followerAccount.id}
            firstName={followerAccount.firstName}
            lastName={followerAccount.lastName}
          />
        ))
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
}

export default AllAccounts;

