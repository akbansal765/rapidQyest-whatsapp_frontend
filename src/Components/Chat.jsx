import blueTicksIcon from "../icons/blueTicks.png";
import greyTicksIcon from "../icons/greyTicks.png";
import singleTickIcon from "../icons/singleTick.png";

function Chat({msg}){
   //converting timestamp to regular time
    function getTimeFromTimestamp(ts) {
        const date = new Date(ts * 1000); // convert seconds → ms
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        return `${hours}.${minutes}`;
    }

    const time = getTimeFromTimestamp(msg.timestamp); // e.g., "12.10"

    //select ticks image
    const msgStatus = msg.statuses[msg.statuses.length - 1]?.status || "";
    const statusIcons = {
        sent: singleTickIcon,
        delivered: greyTicksIcon,
        read: blueTicksIcon
    };
    const tickImage = statusIcons[msgStatus];

    return (
        <div className="chat_component">
           <div className="chat_content_container" style={{marginLeft: msg.direction == "outgoing" ? "auto" : ""}}>
              <div className="chat_message_box">
                <p>{msg?.content?.text}</p>
              </div>
              <div className="chat_time_status_box">
                <p>{time}</p>
                {msg?.direction == "outgoing" && <img src={tickImage} alt="message read" />}
              </div>
           </div>
        </div>
    )
}

export default Chat;