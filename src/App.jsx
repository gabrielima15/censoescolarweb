import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./views/Home";
import InstituicaoEnsino from "./views/InstituicaoEnsino";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/instituicaoensino" element={<InstituicaoEnsino />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
