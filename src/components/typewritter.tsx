import React from 'react'
import TypewriterComponent from 'typewriter-effect'

const typewritter = (Data: string) => {
    return (
        <>
            <TypewriterComponent onInit={(typewriter) => { typewriter.typeString(Data).pauseFor(2500).start() }} options={{ autoStart: true, delay: 60, cursor: "" }} />
        </>
    )
}

export default typewritter
