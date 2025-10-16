// Firebase 설정 (본인 정보로 교체!)
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
  import { getDatabase, ref, onValue, runTransaction } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
  const db = firebase.firestore();
  const auth = firebase.auth();
  
  const seatGrid = document.getElementById("seatGrid");
  const confirmBtn = document.getElementById("confirmBtn");
  const statusDiv = document.getElementById("status");
  const zoneLabel = document.getElementById("zoneLabel");
  
  let currentZone = 'A';
  let studentId = prompt("학번을 입력하세요:"); // 접속 시 학번 입력받기

  function renderSeats(zone) {
    currentZone = zone;
    const seating = document.getElementById("seating");
    seating.innerHTML = "";

    const seatsRef = ref(db, "seats/" + zone);
    onValue(seatsRef, snapshot => {
      const seats = snapshot.val();
      let columns = Math.sqrt(seats.length);
      if (!Number.isInteger(columns)) columns = Math.ceil(seats.length / 4);

      seating.innerHTML = "";
      seats.forEach((owner, i) => {
        const seat = document.createElement("div");
        seat.classList.add("seat");

        if (owner !== null) {
          seat.classList.add("taken");
          seat.innerText = owner === studentId ? "내 좌석" : "X"; // 내 좌석이면 표시
        } else {
          seat.innerText = i + 1;
          seat.onclick = () => selectSeat(i);
        }

        seating.appendChild(seat);
        if ((i + 1) % columns === 0) {
          seating.appendChild(document.createElement("br"));
        }
      });
    });
  }

  function selectSeat(index) {
    const seatRef = ref(db, "seats/" + currentZone + "/" + index);
    runTransaction(seatRef, seat => {
      if (seat === null) {
        return studentId; // 좌석에 학번 기록
      } else {
        alert("이미 선택된 좌석입니다!");
        return seat;
      }
    });
  }
  
  // 신청 확정
  confirmBtn.addEventListener("click", async () => {
    if (!selectedSeat) return;
  
    const seatRef = db.collection("seats").doc(selectedSeat);
    const doc = await seatRef.get();
  
    if (doc.exists) {
      statusDiv.innerText = "이미 예약된 좌석입니다 😢";
      return;
    }
  
    await seatRef.set({
      uid: auth.currentUser.uid,
      zone: currentZone,
      time: firebase.firestore.FieldValue.serverTimestamp()
    });
  
    statusDiv.innerText = `✅ ${selectedSeat} 좌석 신청 성공!`;
    confirmBtn.disabled = true;
  });
  
  // 구역 변경
  function changeZone(zone) {
    currentZone = zone;
    renderSeats(zone);
  }
  
  // 첫 시작은 A구역
  renderSeats("A");
  
  // 전역 접근 가능하도록
  window.changeZone = changeZone;
  