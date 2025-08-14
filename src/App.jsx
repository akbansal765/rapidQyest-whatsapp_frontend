import { useState, useEffect } from "react"
import ChatsPanel from "./Components/ChatsPanel"
import ConversationPanel from "./Components/ConversationPanel"
import SideNavbar from "./Components/sideNavbar"

function App() {
    
    const [convId, setConvId] = useState("");
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
    const [showConversation, setShowConversation] = useState(false);

    //it allways executes once the user change the size of the screen
    useEffect(() => {
      function handleResize() {
        setIsMobile(window.innerWidth <= 600);
      }
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

  return (
    <>
      <div className="app_component">
        <SideNavbar />
        {!isMobile && <ChatsPanel setConvId={setConvId} setShowConversation={setShowConversation}/>}
        {isMobile ? (
          showConversation ? <ConversationPanel convId={convId} isMobile={isMobile} setShowConversation={setShowConversation}/> : <ChatsPanel setConvId={setConvId} setShowConversation={setShowConversation}/>
        ) : (
          <ConversationPanel convId={convId} isMobile={isMobile} setShowConversation={setShowConversation}/>
        )}
      </div>
    </>
  )
}

export default App
