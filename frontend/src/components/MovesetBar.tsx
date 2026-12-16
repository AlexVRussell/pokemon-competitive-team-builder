import Draggable from 'react-draggable';
import {useRef} from "react";

function MovesetBar() {
    const nodeRef = useRef<HTMLDivElement>(null)
    return (
        <Draggable nodeRef={nodeRef}>
            <div ref={nodeRef} style={{
                height: "50%",
                width: "250px",
                position: 'fixed',
                right: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                padding: '16px',
                borderRadius: '8px 0 0 8px',
                borderStyle: 'solid',
                borderColor: 'black',
            }}>
            </div>
        </Draggable>
    )
}

export default MovesetBar