import { Outlet } from "react-router-dom";
import Header from "./Header";
import userContext from "../ultis/UserContext.js";

function RootLayout() {
  return (
    <userContext.Provider value={{ loggedInUser: "Roshani" }}>
      <Header />
      <Outlet />
    </userContext.Provider>
  );
}

export default RootLayout;
