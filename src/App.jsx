import { useRef, useState, useEffect , useCallback} from "react";
import Sites from "./components/Sites.jsx";
import { AVAILABLE_SITE } from "./data.js";
import Modal from "./components/Modal.jsx";
import DeleteConfirmation from "./components/DeleteConfirmation.jsx";
import logoImg from "./assets/logo.png";
import { sortPlacesByDistance } from "./loc.js";

function App() {
  const storedIds = JSON.parse(localStorage.getItem("selectedPlaces")) || [];
  const storedPlaces = storedIds.map((id) =>
    AVAILABLE_SITE.find((place) => place.id === id)
  );

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const selectedPlace = useRef();
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [pickedPlaces, setPickedPlaces] = useState(storedPlaces);
  
  /** 방문가능한 사이트 설정  */
  useEffect(() => {    
      setAvailablePlaces(AVAILABLE_SITE);
  }, [availablePlaces]);

  function handleStopRemovePlace() {
    setModalIsOpen(false); // 모달창 닫기
  }

  function handleSelectSite(id, siteSrc) {
    setPickedPlaces((prevPickedPlaces) => {
      if (prevPickedPlaces.some((place) => place.id === id)) {
        return prevPickedPlaces;
      }
      const place = AVAILABLE_SITE.find((place) => place.id === id);
      return [place, ...prevPickedPlaces];
    });

    const storedIds = JSON.parse(localStorage.getItem("selectedPlaces")) || [];

    if (storedIds.indexOf(id) === -1) {
      localStorage.setItem(
        "selectedPlaces",
        JSON.stringify([id, ...storedIds])
      );
    }

		/** 
		 * 
		 */
		console.log('siteSrc',siteSrc);
		window.open(siteSrc, "_blank");
  }

  const handleRemovePlace = useCallback(function handleRemovePlace() {
    setPickedPlaces((prevPickedPlaces) =>
      prevPickedPlaces.filter((place) => place.id !== selectedPlace.current)
    );
    setModalIsOpen(false);

    const storedIds = JSON.parse(localStorage.getItem("selectedPlaces")) || [];
    localStorage.setItem(
      'selectedPlaces',
      JSON.stringify(storedIds.filter((id) => id !== selectedPlace.current))
    );
  }, []);
  

  return (
    <>
      

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h3>BIG ROOT HISTORY OF APP</h3>
        <p>
					연습용 페이지 겸 포트폴리오 페이지입니다.<br/>
					공부했던 내용을 적용하고 있으며,
					계속 개선 되갈 예정입니다.<br/>
					강의, 블로그 , 구글 검색을 통해 배운 내용을 적용하고 있습니다.
				</p>
      </header>
      <main>
        <Sites
          title="현재 올려진 앱/사이트 목록 "
          sites={availablePlaces}
          fallbackText="방문가능한 사이트 입니다."
          onSelectSite={handleSelectSite}
        />
      </main>
    </>
  );
}

export default App;
