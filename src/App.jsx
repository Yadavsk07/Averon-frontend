import { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ConsultationModal from "./components/ConsultationModal";
import Toast from "./components/Toast";
import AboutPage from "./pages/AboutPage";
import FAQPage from "./pages/FAQPage";
import GalleryPage from "./pages/GalleryPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";

const TOAST_TIMEOUT_MS = 3200;

function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useMemo(
    () => (message, tone = "success") => {
      setToast({ message, tone });
    },
    []
  );

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = window.setTimeout(() => setToast(null), TOAST_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <BrowserRouter>
      <Layout onOpenConsultation={() => setIsConsultationOpen(true)}>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenConsultation={() => setIsConsultationOpen(true)}
                showToast={showToast}
              />
            }
          />
          <Route
            path="/about"
            element={<AboutPage onOpenConsultation={() => setIsConsultationOpen(true)} />}
          />
          <Route
            path="/faq"
            element={
              <FAQPage
                onOpenConsultation={() => setIsConsultationOpen(true)}
                showToast={showToast}
              />
            }
          />
          <Route
            path="/designs/:categorySlug"
            element={
              <GalleryPage
                onOpenConsultation={() => setIsConsultationOpen(true)}
                showToast={showToast}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        showToast={showToast}
      />
      <Toast toast={toast} />
    </BrowserRouter>
  );
}

export default App;
