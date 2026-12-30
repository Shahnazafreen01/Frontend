import { useEffect, useState } from "react";
import { checkBackend } from "./services/api";
import Signup from "./pages/Signup.jsx"; // <-- ye line add karo

function App() {
    const [message, setMessage] = useState("Connecting...");

    useEffect(() => {
        checkBackend()
            .then((data) => setMessage(data.message))
            .catch((error) => setMessage(error.message));
    }, []);

    return (
        <div>
            {/* <h2 style={{textAlign: "center", color: "green"}}>{message}</h2>
             */}
            <Signup /> {/* <-- ye add karo */}
        </div>
    );
}

export default App;