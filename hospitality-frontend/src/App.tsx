import { BrowserRouter } from "react-router-dom";
import SmoothScroll from "./components/effects/SmoothScroll";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <AppRoutes />
      </SmoothScroll>
    </BrowserRouter>
  );
}