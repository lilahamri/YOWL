import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing/Landing";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Step1 from "./pages/Steps/Step1";
import Step2 from "./pages/Steps/Step2";
import Step3 from "./pages/Steps/Step3";
import Match from "./pages/Match/Match";
import Match2 from "./pages/Match/Match2";
import Match3 from "./pages/Match/Match3";
import Match4 from "./pages/Match/Match4";
import MatchPopup from "./pages/Match/MatchPopupSarah";
import MatchPopupEmma from "./pages/Match/MatchPopupEmma";
import MatchPopupLina from "./pages/Match/MatchPopupLina";
import MatchPopupMaya from "./pages/Match/MatchPopupMaya";
import ChatSarah from "./pages/Chat/ChatSarah";
import ChatEmma from "./pages/Chat/ChatEmma";
import ChatMaya from "./pages/Chat/ChatMaya";
import ChatLina from "./pages/Chat/ChatLina";
import ChatTemplate from "./pages/Chat/ChatTemplate";



export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup/step1" element={<Step1 />} />
        <Route path="/signup/step2" element={<Step2 />} />
        <Route path="/signup/step3" element={<Step3 />} />
        <Route path="/match" element={<Match />} />
        <Route path="/match2" element={<Match2 />} />
        <Route path="/match3" element={<Match3 />} />
        <Route path="/match4" element={<Match4 />} />
        <Route path="/match-popup-sarah" element={<MatchPopup />} />
        <Route path="/match-popup-emma" element={<MatchPopupEmma />} /> 
        <Route path="/match-popup-lina" element={<MatchPopupLina />} />
        <Route path="/match-popup-maya" element={<MatchPopupMaya />} /> 
        <Route path="/chat-sarah" element={<ChatSarah />} />
        <Route path="/chat-template" element={<ChatTemplate />} />  
        <Route path="/chat-emma" element={<ChatEmma />} />  
        <Route path="/chat-lina" element={<ChatLina />} />  
        <Route path="/chat-maya" element={<ChatMaya />} />  
    
      </Routes>
    </BrowserRouter>
  );
}