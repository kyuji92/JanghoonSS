import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue } from 'firebase/database';

// 이 부분은 여러분의 firebaseConfig로 초기화됩니다.
const firebaseConfig = {
    apiKey: "AIzaSyCuHFJUUfsWgR0lhZ6SyO83WohFTEB0Jgg",
    authDomain: "janghoon-self-study.firebaseapp.com",
    databaseURL: "https://janghoon-self-study-default-rtdb.firebaseio.com",
    projectId: "janghoon-self-study",
    storageBucket: "janghoon-self-study.firebasestorage.app",
    messagingSenderId: "1032637463470",
    appId: "1:1032637463470:web:84f4e858f4112c404f263f",
    measurementId: "G-FXCPGEZ71J"
  };
  
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const seatsRef = ref(database, 'seats'); // 'seats'는 여러분의 JSON 데이터 루트 경로에 따라 변경될 수 있습니다.

onValue(seatsRef, (snapshot) => {
  const data = snapshot.val(); // 데이터 스냅샷을 JavaScript 객체로 가져옵니다.
  if (data) {
    console.log("실시간 좌석 데이터:", data);
    // 여기에 데이터를 화면에 표시하는 로직을 작성합니다.
    // 예를 들어, data를 HTML 요소로 변환하여 DOM에 추가할 수 있습니다.
    const appElement = document.getElementById('app'); // 데이터를 표시할 HTML 요소 (예: div)
    if (appElement) {
      appElement.innerHTML = ''; // 기존 내용 지우기
      for (const seatId in data) {
        const seat = data[seatId];
        const seatDiv = document.createElement('div');
        seatDiv.textContent = `좌석 ID: ${seatId}, 상태: ${seat.status || '사용 가능'}`;
        appElement.appendChild(seatDiv);
      }
    }
  } else {
    console.log("좌석 데이터가 없습니다.");
  }
});
