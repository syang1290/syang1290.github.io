import { Routes, Route } from "react-router-dom";
import { About } from "./components/About";
import { Resume } from "./components/Resume";
import { Work } from "./components/Work"; 

function App() {
  return (
    <Routes>
      <Route path="/" element={<About />} />
      <Route path="/about" element={<About />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/work" element={<Work />} /> 
    </Routes>
  );
}

export default App;

// reminder: after adding changes, committing, and pushing to main, run "npm run deploy" to update the live site.
// if we want to deploy this on github pages from a branch, then we need to add to package.json to add a predeploy and deploy scripts.
// gh-pages -d dist command in scripts creates a separate branch from main