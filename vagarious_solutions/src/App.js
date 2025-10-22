import React, { useState } from "react";
import "./App.css";
import Header from "./components/header";
import Home from "./components/home";
import Services from "./components/services";
import Careers from "./components/careers";
import Contact from "./components/contact";
import Footer from "./components/footer";
import AboutUs from "./components/aboutus";
import Apply from "./components/apply";
import Jobs from "./components/jobs";
import MobileApp from "./components/mobileapp";
import Digital from "./components/digital";
import Staffing from "./components/staffing";

function App() {

  const [section, setSection] = useState("home");

  
  const renderSection = () => {
    if (section === "home") return <Home />;
    if (section === "aboutus") return <AboutUs />;
    if (section === "services") return<Services
  onMenuClick={() => setSection("jobs")}
  onMenuClickMobile={() => setSection("mobile")}
  onMenuClickDigital={() => setSection("digital")}
  onMenuClickStaffing={() => setSection("staffing")}

/>
    

    
    if (section === "careers") return <Careers />;
    if (section === "contact") return <Contact />;
    if (section === "apply") return <Apply />;
    if (section === "jobs") return <Jobs />;
  
    if (section === "mobile") return <MobileApp />;
    if (section === "digital") return <Digital />;
    if (section === "staffing") return <Staffing />;


    
  };

  return (
    <div>
      <Header onMenuClick={setSection} />
      {renderSection()}
      <Footer />
    </div>
  );
}

export default App;