import { useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

function Modal({ open, children }) {

  const dialog = useRef();

  useEffect(() => { // useEffect 를 사용한 이유는 모달창이 열리거나 닫히는 건 ref 설정이 완료된 후에 가능하기 때문에
    if(open){
      dialog.current.showModal();
    } else {
      dialog.current.close();
    }
  }, [open]);

  
  return createPortal(
    <dialog className="modal" ref={dialog}>
      {open ? children : null}
    </dialog>,
    document.getElementById('modal')
  );

}

export default Modal;
