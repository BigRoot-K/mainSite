import { useEffect } from "react";
import ProgressBar from "./ProgressBar";

const TIMER = 3000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {

  console.log('DeleteConfirmation load');

  useEffect(()=> {

    console.log('TIMER SET');
    const timer =  setTimeout(() => {
      onConfirm();
    }, TIMER);

    return () => {
      console.log('Cleaning up timer')
      clearTimeout(timer);
    }
  }, [onConfirm]);
  

  return (
    <div id="delete-confirmation">
      <h2>삭제창</h2>
      <p>삭제 하시겠습니까?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <ProgressBar timer={TIMER}/>
    </div>
  );
}
