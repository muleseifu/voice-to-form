import React, { useState } from "react";


const useSpeechToText = () => {

    const[isListening, setIsListening] = useState(false)
    const[transcript, setTranscript] = useState("")
    const recognitionRef = useRef(null)

    useEffect(()=>{
        if (!(webkitSpeechRecognition in window)) {
            console.error("Web speech api is not supported")
            return
        }
        recognitionRef.current = new window.webkitSpeechRecognition()
        const recognition = recognitionRef.current
        recognition.interimResults = options.interimResults || true
        recognition.lang = options.lang || "en-US"
        recognition.continuous = options.continuous || false

        if("webkitSpeechGrammarList" in window){
            const grammar = ""

        }
    }, [])
    return(
        <div>
        
        
        </div>
    )
}

export default useSpeechToText