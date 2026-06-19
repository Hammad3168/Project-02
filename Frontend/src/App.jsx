import Routers from "./routes/Routes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { UserProvider } from "./UserContext.jsx";

function App() {
  return (
    <div>
      <UserProvider>
        <Routers />
        <ToastContainer position="bottom-right" autoClose={3000} />
      </UserProvider>
    </div>
  );
}

export default App;
