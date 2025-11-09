import React from "react";
import "./App.css";
import Header from "./react/components/Header";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ListPosts from "./pages/ListPosts";
import EachPost from "./pages/EachPost";
import { FilterProvider } from "./react/components/ListPosts/context";

function App() {
  return (
    <BrowserRouter>
      <FilterProvider>
        <section className="App">
          <Header />
          <Routes>
            <Route path="/" element={<ListPosts />} />
            <Route path="/:id" element={<EachPost />} />
          </Routes>
        </section>
      </FilterProvider>
    </BrowserRouter>
  );
}

export default App;
