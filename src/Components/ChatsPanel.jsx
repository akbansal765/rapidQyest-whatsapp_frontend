import newChatIcon from "../icons/newChat.png";
import menuIcon from "../icons/menu.png";
import searchIcon from "../icons/search.png";
import Message from "./message";
// import conversations from "../assets/dummyData";
import { useEffect, useRef, useState } from "react";

function ChatsPanel({setConvId, setShowConversation}){

    const [conversations, setConversations] = useState([]);
    const [value, setValue] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const searchBar = useRef(null);
    //filter buttons setting active classes
    const [active, setActive] = useState("All");
    const buttons = ["All", "Unread", "Favorites", "Groups"];

    function handleFilterChats(e){
        setValue(e.target.value);
    }
    // functions for applying border style on search bar based on focus
    function handleSearchBarFocus(){
        const searchBarEl = searchBar?.current;
        searchBarEl.classList.add("search_bar_focus");
    }
    function handleSearchBarOutOfFocus(){
        const searchBarEl = searchBar?.current;
        searchBarEl.classList.remove("search_bar_focus");
    }
    
    //fetching all the contacts once user open the site
    useEffect(() => {
       async function fetchConversations(){
          try{
            const response = await fetch("http://localhost:5000/conversations");
                if(!response.ok){
                    throw new Error("Unable to fetch conversations!!");
                }
                const data = await response.json();
                if(data.length === 0){
                    throw new Error(data.message || "No conversations Exist!!")
                }
                setConversations(data);
                setErrorMessage("");
          }catch(err){
                console.log(err.message);
                setErrorMessage(err.message);
          }
       }
       fetchConversations();
    }, [])
    
    //chats to display - also display the filtered out items based on search bar
    const filteredItems = conversations?.filter(conv => conv?.participants[1]?.name?.toLowerCase().includes(value?.toLowerCase()));

    return (
        <div className="chatsPanel_component">
            <div className="chatsPanel_buttons_box">
                <div className="chatsPanel_header_box">
                    <p>WhatsApp</p>
                    <div className="chatsPanel_header_btns_box">
                        <button>
                            <img src={newChatIcon} alt="new chat" />
                        </button>
                        <button>
                            <img src={menuIcon} alt="menu" />
                        </button>
                    </div>
                </div>
                <div className="chatsPanel_searchBar_box">
                    <div onFocus={handleSearchBarFocus} onBlur={handleSearchBarOutOfFocus} className="search_bar_input_container" ref={searchBar}>
                        <div className="search_icon">
                           <img src={searchIcon} alt="search" />
                        </div>
                        <input type="text" onChange={handleFilterChats} value={value} placeholder="Search or start a new chat"/>
                    </div>
                </div>
                <div className="chatsPanel_filter_btns_box">
                    {buttons.map((btn) => (
                        <button
                        key={btn}
                        className={active === btn ? "active" : ""}
                        onClick={() => setActive(btn)}
                        >
                        {btn}
                        </button>
                    ))}
                </div>
            </div>
            <div className="chatsPanel_messages_box">
            {errorMessage && <div className="error_message_box"><p>{errorMessage}...</p></div>}
              {filteredItems.map(conv => {
                return <Message conv={conv} key={conv.conversationId} setConvId={setConvId} setShowConversation={setShowConversation}/>
              })}
            </div>
        </div>
    )
}

export default ChatsPanel;