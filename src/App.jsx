import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";
import { NotFound } from "./assets/pages/NotFound";
import { Home } from "./assets/pages/Home.jsx";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Toaster
        position="bottom-right"
        toastOptions={{
          className:
            "!bg-card !text-foreground !border !border-border !shadow-xl",
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
