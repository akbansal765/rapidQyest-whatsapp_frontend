import dpIcon from "../icons/user.png";
import videoIcon from "../icons/video.png";
import downIcon from "../icons/down.png";
import searchIcon from "../icons/search_white.png";
import menuIcon from "../icons/menu.png";
import attachIcon from "../icons/add.png";
import addEmojiIcon from "../icons/addEmoji.png";
import micIcon from "../icons/mic_white.png";
import sendIcon from "../icons/send.png"; 
import { useEffect, useState } from "react";
import Chat from "./chat";
// import conversations from "../assets/dummyData";
import DefaultComponent from "./defaultComponent";
import backIcon from "../icons/back.png";

function ConversationPanel({convId, isMobile, setShowConversation}){

    const [message, setMessage] = useState("");
    const [isUserTyping, setIsUserTyping] = useState(false);
    const [conversation, setConversation] = useState(null);
    const [msgs, setMsgs] = useState([]);

    function handleOnChange(e){
       setIsUserTyping(true);
       setMessage(e.target.value)
    }

    //close the conversations panel once user click on back button - For Mobile UI only
    function handleHideConversationPanel(){
        setShowConversation(false);
    }

    async function handleSendMessage(){
        const textMessage = {
            content: {text: message},
            timestamp: Math.floor(Date.now() / 1000),
            direction: "outgoing",
            statuses: [{ status: "sent" }]
        }
        setMsgs(prev => [textMessage, ...prev]);
        setMessage("");

        try{
            if(!convId) return;
            const response = await fetch(`http://localhost:5000/message/${convId}`, {
                method: "POST",
                headers: {
                "Content-Type": "application/json"
                },
                body: JSON.stringify(textMessage)
            });
            if(!response.ok){
                throw new Error("Unable to add message to DB!!");
            }
            const data = await response.json();
            console.log(data.message);
        }catch(err){
            console.log(err.message)
        }
    };

    useEffect(() => {
       if(message.length == 0){
        setIsUserTyping(false);
       }
    }, [message])

    //fetching all the conversations once user click on specific contact
    useEffect(() => {
        async function fetchMessagesAndConversation(){
            try{
            if(!convId) return;
            const response = await fetch(`http://localhost:5000/messages/${convId}`);
            if(!response.ok){
                throw new Error("Unable to fetch messages!!");
            }
            const data = await response.json();
            if(data.messages.length == 0){
                throw new Error(data.message || "No Messages Exist!!")
            }
            setConversation(data.conversation);
            setMsgs(data.messages);
          }catch(err){
                console.log(err.message);
          }
       }
       fetchMessagesAndConversation();
    }, [convId]);

    // show the default component when no contact is selected and there are no conversations set
    if(!conversation){
        return <DefaultComponent />
    }

    return (
        <div className="conversationPanel_component">
           <div className="conversation_header_box">
              <div className="conversation_dp_details_box">
                 <div className="conversation_dp_box">
                    <img src={dpIcon} alt="display image" />
                 </div>
                 <p className="conversation_from_name">{conversation?.participants[1]?.name}</p>
              </div>
              <div className="conversation_header_btns_box">
                    <button className="converstion_video_btn">
                        <img src={videoIcon} alt="video call" />
                        <img src={downIcon} alt="icon" />
                    </button>
                    <button className="conversation_header_btn">
                        <img src={searchIcon} alt="search text" />
                    </button>
                    <button className="conversation_header_btn">
                        <img src={menuIcon} alt="menu" />
                    </button>
              </div>
           </div>
{/* /////////////////////////////////////////////////////////////////////////////////////////////////// */}
           <div className="conversation_messages_box">
            {msgs?.map((msg, index) => {
                return <Chat msg={msg} key={msg.id || msg._id || index}/>
            })}
            {isMobile && <div className="back_to_chats_btn_box">
                            <button onClick={handleHideConversationPanel}>
                                <img src={backIcon} alt="back to chats" />
                            </button>
                        </div>
            }
           </div>
{/* /////////////////////////////////////////////////////////////////////////////////////////////////// */}
           <div className="conversation_write_message_box">
             <div className="conversation_send_message_bar">
                <div className="message_bar_attach_btns">
                    <button>
                        <img src={attachIcon} alt="attach file" />
                    </button>
                    <button>
                        <img src={addEmojiIcon} alt="insert emoji" />
                    </button>
                </div>
                <input onChange={handleOnChange} value={message} className="sendMessage_input" type="text" placeholder="Type a message"/>
                <div className="message_bar_mic_sendMessage_btn">
                    {!isUserTyping && <button className="message_recording_btn"><img className="mic_icon" src={micIcon} alt="recording" /></button>}
                    {isUserTyping && <button onClick={handleSendMessage} className="send_message_btn"><img src={sendIcon} alt="recording" /></button>}
                </div>
             </div>
           </div>
        </div>
    )
}

export default ConversationPanel;