

/** 사이트 이미지 */
import questionQuizImg from './assets/question-quiz.png';
import oxQuizImg from './assets/ox-quiz.png';

export const AVAILABLE_SITE = [
	{
    id: 'p2',
    title: 'OX 퀴즈',
    image: {
      src: oxQuizImg,
			
      alt: '기본적인 리액트 기능을 연습하기 위한 앱',
    },
		siteSrc: 'https://react-ox-quiz-app.firebaseapp.com/',
    lat: 25.0,
    lon: 0.0,
  },
  {
    id: 'p1',
    title: '질문형 퀴즈',
    image: {
      src: questionQuizImg,
			siteSrc: 'https://react-quiz-app-db225.firebaseapp.com/',
      alt: '비동기 처리 방법을 연습하기 위한 앱',
    },
		siteSrc: 'https://react-quiz-app-db225.firebaseapp.com/',
    lat: 44.5588,
    lon: -80.344,
  }
  
];
