import chatsIcon from "../icons/chats.png";
import statusIcon from "../icons/status.png";
import channelIcon from "../icons/channels.png";
import communityIcon from "../icons/community.png";
import metaAiIcon from "../icons/metaAi.png";
import settingsIcon from "../icons/settings.png"
import userIcon from "../icons/user.png"

function SideNavbar(){
    return (
        <div className="sideNavbar_component">
            <div className="sideNavbar_nav_icons">
                <div className="sideNavbar_nav_icons_box_1">
                    <div className="sideNavbar_chat_icon" style={{backgroundColor: "rgb(54, 54, 54)"}}><img src={chatsIcon} alt="chats" /></div>
                    <div className="sideNavbar_icon"><img src={statusIcon} alt="status" /></div>
                    <div className="sideNavbar_icon"><img src={channelIcon} alt="channels" /></div>
                    <div className="sideNavbar_icon"><img src={communityIcon} alt="community" /></div>
                </div>
                <div className="sideNavbar_nav_icons_box_2">
                    <div className="upper_border_box"></div>
                    <div><img src={metaAiIcon} alt="meta ai" /></div>
                </div>
            </div>
            <div className="sideNavbar_account_icons">
                <div><img src={settingsIcon} alt="settings" /></div>
                <div className="sideNavbar_user_icon"><div><img src={userIcon} alt="my account" /></div></div>
            </div>
        </div>
    )
}

export default SideNavbar;