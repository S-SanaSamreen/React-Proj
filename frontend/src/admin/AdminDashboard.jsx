// import { useState, useEffect} from "react";

// import Products from "./Products";
// import Messages from "./Messages";

// //import {getProducts, getMessages} from "../axios";

// function AdminDashboard() {

//   const [activePage, setActivePage] =
//     useState("dashboard");



//   return (

//     <div
//       style={{
//         display: "flex",
//         minHeight: "100vh"
//       }}
//     >

//       {/* Sidebar */}

//       <div
//         style={{
//           width: "250px",
//           backgroundColor: "#1f2937",
//           color: "white",
//           padding: "20px"
//         }}
//       >

//         <h2>Admin Panel</h2>

//         <hr />

//         {/* <p
//           style={{ cursor: "pointer" }}
//           onClick={() =>
//             setActivePage("dashboard")
//           }
//         >
//           Dashboard
//         </p> */}

//         <p
//           style={{ cursor: "pointer" }}
//           onClick={() =>
//             setActivePage("products")
//           }
//         >
//           Products
//         </p>

//         <p
//           style={{ cursor: "pointer" }}
//           onClick={() =>
//             setActivePage("messages")
//           }
//         >
//           Messages
//         </p>

//       </div>

//       {/* Content Area */}

//       <div
//         style={{
//           flex: 1,
//           padding: "30px"
//         }}
//       >

//         {/* { {
//           activePage === "dashboard" && (
//             <>
//               <h1>Dashboard</h1>

//               <div
//                 style={{
//                   display: "flex",
//                   gap: "20px"
//                 }}
//               >

//                 <div
//                   style={{
//                     padding: "20px",
//                     background: "#f3f4f6",
//                     borderRadius: "10px"
//                   }}
//                 >
//                   //Total Products
//                 </div>

//                 <div
//                   style={{
//                     padding: "20px",
//                     background: "#f3f4f6",
//                     borderRadius: "10px"
//                   }}
//                 >
//                   //Total Messages
//                 </div> }

//               </div>
//             </>
//           )
//         } */}

//         {
//           activePage === "products" &&
//           <Products />
//         }

//         {
//           activePage === "messages" &&
//           <Messages />
//         }

//       </div>

//     </div>

//   );
// }

// export default AdminDashboard;





import { useState, useEffect } from "react";

import Products from "./Products";
import Messages from "./Messages";

import {
  getProducts,
  getMessages
} from "../axios";

function AdminDashboard() {

  const [activePage, setActivePage] =
    useState("dashboard");

  const [productCount, setProductCount] =
    useState(0);

  const [messageCount, setMessageCount] =
    useState(0);

  useEffect(() => {

  const token =
    localStorage.getItem("token");

  if (!token) {

    window.location.href =
      "/admin";

  }

}, []);

  useEffect(() => {

    loadDashboard();

  }, []);

  const loadDashboard = async () => {

    try {

      const products =
        await getProducts();

      const messages =
        await getMessages();

      setProductCount(
        products.length
      );

      setMessageCount(
        messages.length
      );

    }
    catch(error){

      console.log(error);

    }

  };

  return (

    <div
      style={{
        display: "flex",
        minHeight: "100vh"
      }}
    >

      {/* Sidebar */}

      <div
        style={{
          width: "250px",
          backgroundColor: "#1f2937",
          color: "white",
          padding: "20px"
        }}
      >

        <h2>Admin Panel</h2>

        <hr />

        <p
          style={{
            cursor: "pointer"
          }}
          onClick={() =>
            setActivePage("dashboard")
          }
        >
          Dashboard
        </p>

        <p
          style={{
            cursor: "pointer"
          }}
          onClick={() =>
            setActivePage("products")
          }
        >
          Products
        </p>

        <p
          style={{
            cursor: "pointer"
          }}
          onClick={() =>
            setActivePage("messages")
          }
        >
          Messages
        </p>

        <p
          style={{
            cursor: "pointer",
            color: "red"
          }}
          onClick={() => {

            localStorage.removeItem(
              "token"
            );

            window.location.href =
              "/admin";

          }}
        >
          Logout
        </p>

      </div>

      {/* Content */}

      <div
        style={{
          flex: 1,
          padding: "30px",
          backgroundColor: "#f3f4f6"
        }}
      >

        {
          activePage === "dashboard" && (

            <>
              <h1>Dashboard</h1>

              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  marginTop: "20px"
                }}
              >

                <div
                  style={{
                    width: "250px",
                    backgroundColor: "#3b82f6",
                    color: "white",
                    padding: "30px",
                    borderRadius: "12px"
                  }}
                >

                  <h3>Total Products</h3>

                  <h1>
                    {productCount}
                  </h1>

                </div>

                <div
                  style={{
                    width: "250px",
                    backgroundColor: "#10b981",
                    color: "white",
                    padding: "30px",
                    borderRadius: "12px"
                  }}
                >

                  <h3>Total Messages</h3>

                  <h1>
                    {messageCount}
                  </h1>

                </div>

              </div>

            </>

          )
        }

        {
          activePage === "products" &&
          <Products />
        }

        {
          activePage === "messages" &&
          <Messages />
        }

      </div>

    </div>

  );
}

export default AdminDashboard;