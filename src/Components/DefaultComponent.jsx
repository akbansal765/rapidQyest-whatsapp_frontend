import downloadWhatsappImage from "../icons/download_whatsapp.png";
import lockIcon from "../icons/lock.png"

function DefaultComponent(){
    return (
        <div className="default_conversation_panel_component">
            <img src={downloadWhatsappImage} alt="download whatsapp" />
            <p className="download_whatsapp_heading">Download WhatsApp for Windows</p>
            <p className="whatsapp_description">Make calls, share your screen and get a faster experience when you download the Windows app</p>
            <button className="download_whatsapp_btn">Download</button>
            <div>
                <img src={lockIcon} alt="lock icon" />
                <span>Your personal messages are end-to-end encrypted</span>
            </div>
        </div>
    )
}

export default DefaultComponent;