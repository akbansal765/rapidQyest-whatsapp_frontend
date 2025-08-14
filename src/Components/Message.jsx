import defaultDpIcon from "../icons/user.png"

function Message({conv, setConvId, setShowConversation}){

    // function to get the last date of last message
    const lastMsgDate = conv.messages[conv.messages.length - 1].timestamp;
    function formatTimestamp(ts) {
        const now = new Date();
        const date = new Date(ts * 1000); // convert seconds → ms
        const diffInDays = (now - date) / (1000 * 60 * 60 * 24);

        if (diffInDays <= 7) {
            // Return day of week (e.g., "Monday")
            return date.toLocaleDateString('en-US', { weekday: 'long' });
        } else {
            // Return formatted date (e.g., "11-01-2022")
            return date.toLocaleDateString('en-GB'); // dd/mm/yyyy
        }
    }
    const date = formatTimestamp(lastMsgDate);

    //get last message content 42 characters only
    const lastMsg = conv.messages[conv.messages.length - 1].content.text.slice(0, 36);
    function getLastMsg(msg){
       if(msg.length > 34){
         return `${msg}...`;
       }else{
         return msg;
       }
    }
    const message = getLastMsg(lastMsg);

    function handleUpdateConversationPage(){
      setConvId(conv.conversationId);
      setShowConversation(true);
    }

    return (
        <div onClick={handleUpdateConversationPage} className="message_component">
          <div className="message_dp_box">
            <img src={defaultDpIcon} alt="message" />
          </div>
          <div className="message_content_box">
            <div className="message_from_date_box">
                <p className="message_from_name">{conv.participants[1].name}</p>
                <p className="message_from_date">{date}</p>
            </div>
            <div className="message_details_description_box">
                <p>{message}</p>
            </div>
          </div>
        </div>
    )
}

export default Message;