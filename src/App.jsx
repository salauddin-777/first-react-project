import { Suspense } from "react";
import "./App.css";
import Footer from "./Components/Footer";
import IssuesManagement from "./Components/IssuesManagement";
import Navbar from "./Components/Navbar";

const fetchIssues = async()=>{
  const result = await fetch('/data.json')
  return result.json();
}

const fetchPromise = fetchIssues()

function App() {

  return (
    <>
      <Navbar></Navbar>
      <Suspense fallback ={<p>Data is Loading</p>}>
        <IssuesManagement fetchPromise={fetchPromise}></IssuesManagement>
      </Suspense>
      

      <Footer></Footer>
    </>
  );
}

export default App;
