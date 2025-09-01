import React, { useState } from "react";


const useSpeechToText = () => {

    const[isListening, setIsListening] = useState(false)
    const[transcript, setTranscript] = useState("")
    const recognitionRef = useRef(null)

    useEffect(()=>{
        if (!(webkitSpeechRecognition in window)) {
            console.error("Web speech api is not working")
        }
    })
    return(
        <div>
        
        
        </div>
    )
}

export default useSpeechToText