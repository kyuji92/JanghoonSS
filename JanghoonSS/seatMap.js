// seatMap.js

/**
 * 구역별 좌석 레이아웃 HTML 정의 (이전 코드와 동일하게 유지)
 * 모든 .seat 요소에 data-id 속성이 추가되었습니다.
 */
const ZONE_LAYOUTS = {
    A: `
        <div class="a-layout">
            <div class="left-blocksa">
                <div class="block-2x2">
                    <div class="seat" data-id="A13">A13</div>
                    <div class="seat" data-id="A16">A16</div>
                    <div class="seat" data-id="A14">A14</div>
                    <div class="seat" data-id="A15">A15</div>
                </div>
                <div class="block-2x2">
                    <div class="seat" data-id="A1">A1</div>
                    <div class="seat" data-id="A4">A4</div>
                    <div class="seat" data-id="A2">A2</div>
                    <div class="seat" data-id="A3">A3</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-2x4">
                    <div class="seat" data-id="A17">A17</div>
                    <div class="seat" data-id="A24">A24</div>
                    <div class="seat" data-id="A18">A18</div>
                    <div class="seat" data-id="A23">A23</div>
                    <div class="seat" data-id="A19">A19</div>
                    <div class="seat" data-id="A22">A22</div>
                    <div class="seat" data-id="A20">A20</div>
                    <div class="seat" data-id="A21">A21</div>
                </div>
                <div class="block-2x4">
                    <div class="seat" data-id="A5">A5</div>
                    <div class="seat" data-id="A12">A12</div>
                    <div class="seat" data-id="A6">A6</div>
                    <div class="seat" data-id="A11">A11</div>
                    <div class="seat" data-id="A7">A7</div>
                    <div class="seat" data-id="A10">A10</div>
                    <div class="seat" data-id="A8">A8</div>
                    <div class="seat" data-id="A9">A9</div>
                </div>
            </div>
        </div>
    `,
    B: `
        <div class="a-layout">
            <div class="left-blocks">
                <div class="block-1x4">
                    <div class="seat" data-id="B28">B28</div>
                    <div class="seat" data-id="B27">B27</div>
                    <div class="seat" data-id="B26">B26</div>
                    <div class="seat" data-id="B25">B25</div>
                </div>
                <div class="block-2x4">
                    <div class="seat" data-id="B1">B1</div>
                    <div class="seat" data-id="B8">B8</div>
                    <div class="seat" data-id="B2">B2</div>
                    <div class="seat" data-id="B7">B7</div>
                    <div class="seat" data-id="B3">B3</div>
                    <div class="seat" data-id="B6">B6</div>
                    <div class="seat" data-id="B4">B4</div>
                    <div class="seat" data-id="B5">B5</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-2x4">
                    <div class="seat" data-id="B29">B29</div>
                    <div class="seat" data-id="B36">B36</div>
                    <div class="seat" data-id="B30">B30</div>
                    <div class="seat" data-id="B35">B35</div>
                    <div class="seat" data-id="B31">B31</div>
                    <div class="seat" data-id="B34">B34</div>
                    <div class="seat" data-id="B32">B32</div>
                    <div class="seat" data-id="B33">B33</div>
                </div>
                <div class="block-2x4">
                    <div class="seat" data-id="B9">B9</div>
                    <div class="seat" data-id="B16">B16</div>
                    <div class="seat" data-id="B10">B10</div>
                    <div class="seat" data-id="B15">B15</div>
                    <div class="seat" data-id="B11">B11</div>
                    <div class="seat" data-id="B14">B14</div>
                    <div class="seat" data-id="B12">B12</div>
                    <div class="seat" data-id="B13">B13</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-2x4">
                    <div class="seat" data-id="B37">B37</div>
                    <div class="seat" data-id="B44">B44</div>
                    <div class="seat" data-id="B38">B38</div>
                    <div class="seat" data-id="B43">B43</div>
                    <div class="seat" data-id="B39">B39</div>
                    <div class="seat" data-id="B42">B42</div>
                    <div class="seat" data-id="B40">B40</div>
                    <div class="seat" data-id="B41">B41</div>
                </div>
                <div class="block-1x2">
                    <div class="seat" data-id="B17">B17</div>
                    <div class="seat" data-id="B18">B18</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-1x4">
                    <div class="seat" data-id="B45">B45</div>
                    <div class="seat" data-id="B46">B46</div>
                    <div class="seat" data-id="B47">B47</div>
                    <div class="seat" data-id="B48">B48</div>
                </div>
            </div>
        </div>
    `,
    C: `
        <div class="a-layout">
            <div class="left-blocks">
                <div class="block-1x4">
                    <div class="seat" data-id="C28">C28</div>
                    <div class="seat" data-id="C27">C27</div>
                    <div class="seat" data-id="C26">C26</div>
                    <div class="seat" data-id="C25">C25</div>
                </div>
                <div class="block-2x4">
                    <div class="seat" data-id="C1">C1</div>
                    <div class="seat" data-id="C8">C8</div>
                    <div class="seat" data-id="C2">C2</div>
                    <div class="seat" data-id="C7">C7</div>
                    <div class="seat" data-id="C3">C3</div>
                    <div class="seat" data-id="C6">C6</div>
                    <div class="seat" data-id="C4">C4</div>
                    <div class="seat" data-id="C5">C5</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-2x4">
                    <div class="seat" data-id="C29">C29</div>
                    <div class="seat" data-id="C36">C36</div>
                    <div class="seat" data-id="C30">C30</div>
                    <div class="seat" data-id="C35">C35</div>
                    <div class="seat" data-id="C31">C31</div>
                    <div class="seat" data-id="C34">C34</div>
                    <div class="seat" data-id="C32">C32</div>
                    <div class="seat" data-id="C33">C33</div>
                </div>
                <div class="block-2x4">
                    <div class="seat" data-id="C9">C9</div>
                    <div class="seat" data-id="C16">C16</div>
                    <div class="seat" data-id="C10">C10</div>
                    <div class="seat" data-id="C15">C15</div>
                    <div class="seat" data-id="C11">C11</div>
                    <div class="seat" data-id="C14">C14</div>
                    <div class="seat" data-id="C12">C12</div>
                    <div class="seat" data-id="C13">C13</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-2x4">
                    <div class="seat" data-id="C37">C37</div>
                    <div class="seat" data-id="C44">C44</div>
                    <div class="seat" data-id="C38">C38</div>
                    <div class="seat" data-id="C43">C43</div>
                    <div class="seat" data-id="C39">C39</div>
                    <div class="seat" data-id="C42">C42</div>
                    <div class="seat" data-id="C40">C40</div>
                    <div class="seat" data-id="C41">C41</div>
                </div>
                <div class="block-1x2">
                    <div class="seat" data-id="C17">C17</div>
                    <div class="seat" data-id="C18">C18</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-1x4">
                    <div class="seat" data-id="C45">C45</div>
                    <div class="seat" data-id="C46">C46</div>
                    <div class="seat" data-id="C47">C47</div>
                    <div class="seat" data-id="C48">C48</div>
                </div>
            </div>
        </div>
    `,
    D: `
        <div class="a-layout">
            <div class="left-blocks">
                <div class="block-1x4">
                    <div class="seat" data-id="D23">D23</div>
                    <div class="seat" data-id="D22">D22</div>
                    <div class="seat" data-id="D21">D21</div>
                    <div class="seat" data-id="D20">D20</div>
                </div>
                <div class="block-1x4">
                    <div class="seat" data-id="D3">D3</div>
                    <div class="seat" data-id="D2">D2</div>
                    <div class="seat" data-id="D1">D1</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-2x4">
                    <div class="seat" data-id="D24">D24</div>
                    <div class="seat" data-id="D31">D31</div>
                    <div class="seat" data-id="D25">D25</div>
                    <div class="seat" data-id="D30">D30</div>
                    <div class="seat" data-id="D26">D26</div>
                    <div class="seat" data-id="D29">D29</div>
                    <div class="seat" data-id="D27">D27</div>
                    <div class="seat" data-id="D28">D28</div>
                </div>
                <div class="block-2x4">
                    <div class="seat" data-id="D4">D4</div>
                    <div class="seat" data-id="D11">D11</div>
                    <div class="seat" data-id="D5">D5</div>
                    <div class="seat" data-id="D10">D10</div>
                    <div class="seat" data-id="D6">D6</div>
                    <div class="seat" data-id="D9">D9</div>
                    <div class="seat" data-id="D7">D7</div>
                    <div class="seat" data-id="D8">D8</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-2x4">
                    <div class="seat" data-id="D32">D32</div>
                    <div class="seat" data-id="D39">D39</div>
                    <div class="seat" data-id="D33">D33</div>
                    <div class="seat" data-id="D38">D38</div>
                    <div class="seat" data-id="D34">D34</div>
                    <div class="seat" data-id="D37">D37</div>
                    <div class="seat" data-id="D35">D35</div>
                    <div class="seat" data-id="D36">D36</div>
                </div>
                <div class="block-2x4">
                    <div class="seat" data-id="D12">D12</div>
                    <div class="seat" data-id="D19">D19</div>
                    <div class="seat" data-id="D13">D13</div>
                    <div class="seat" data-id="D18">D18</div>
                    <div class="seat" data-id="D14">D14</div>
                    <div class="seat" data-id="D17">D17</div>
                    <div class="seat" data-id="D15">D15</div>
                    <div class="seat" data-id="D16">D16</div>
                </div>
            </div>
            <div class="right-blocks">
                <div class="block-1x8">
                    <div class="seat" data-id="D40">D40</div>
                    <div class="seat" data-id="D41">D41</div>
                    <div class="seat" data-id="D42">D42</div>
                    <div class="seat" data-id="D43">D43</div>
                    <div class="seat" data-id="D44">D44</div>
                    <div class="seat" data-id="D45">D45</div>
                    <div class="seat" data-id="D46">D46</div>
                    <div class="seat" data-id="D47">D47</div>
                </div>
            </div>
        </div>
    `
};

class SeatManager {
    constructor() {
        // 💡 1순위: 좌석 예약 맵을 빈 객체로 즉시 초기화합니다.
        this.seatReservations = {}; 

        // 2순위: 좌석 상태를 초기화합니다. (이때 initializeSeatState 내부에서 this.seatReservations를 사용합니다.)
        this.seatsState = this.initializeSeatState();
        
        // --- 2단계: DOM 요소 및 상태 변수 초기화 ---

        this.currentZone = 'A';
        this.selectedSeatId = null; 
        this.selectedDay = null; // 현재 팝업에서 선택된 요일

        // ⭐ 이 변수를 Set으로 변경하여 다중 선택을 처리합니다.
        this.currentModalDaySelections = new Set(); // 현재 팝업에서 임시로 선택된 요일 Set
        // -----------------------------------------------------

        // DOM 요소는 HTML에서 ID를 가져옵니다.
        this.seatingElement = document.getElementById("seating");
        this.zoneTitleElement = document.getElementById("zone-title");
        
        // 팝업(모달) 관련 DOM 요소
        this.modal = document.getElementById('daySelectionModal');
        this.modalSeatIdElement = document.getElementById('modalSeatId');
        this.modalConfirmBtn = document.getElementById('modalConfirmBtn');
        this.dayButtonsContainer = document.getElementById('day-buttons');
        this.selectionStatus = document.getElementById('selection-status');
        
        // --- 3단계: 이벤트 초기화 ---
        this.initializeModalEvents();
    }
    
    /**
     * 모든 좌석 ID를 파싱하여 초기 상태(null)로 설정하고 예약 맵을 초기화합니다.
     */
    initializeSeatState() {
        const state = {};
        for (const zone in ZONE_LAYOUTS) {
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = ZONE_LAYOUTS[zone];
            const seatElements = tempDiv.querySelectorAll('.seat');
            seatElements.forEach(seat => {
                const seatId = seat.dataset.id;
                state[seatId] = null; // 초기 상태는 null (빈 좌석)
                this.seatReservations[seatId] = new Set(); // 예약 요일 맵도 초기화
            });
        }
        return state;
    }

    /**
     * 모달 관련 이벤트 리스너를 초기화합니다.
     */
    initializeModalEvents() {
        // 닫기 버튼 설정
        document.querySelector('.close-button').onclick = () => {
            this.modal.style.display = "none";
        };
        // 모달 바깥 클릭 시 닫기
        window.onclick = (event) => {
            if (event.target === this.modal) {
                this.modal.style.display = "none";
            }
        };
        
        // 요일 버튼 클릭 이벤트 설정
        this.dayButtonsContainer.querySelectorAll('.day-btn').forEach(button => {
            button.addEventListener('click', (e) => this.handleDaySelection(e.target));
        });
        
        // 확정 버튼 이벤트 설정
        this.modalConfirmBtn.addEventListener('click', () => this.confirmDaySelection());
    }

    /**
     * 특정 구역의 좌석을 렌더링하고 이벤트 리스너를 추가합니다.
     * @param {string} zone 렌더링할 구역 (A, B, C, D)
     */
    renderSeats(zone) {
        this.currentZone = zone;
        this.zoneTitleElement.innerText = zone + "구역";
        this.seatingElement.innerHTML = ZONE_LAYOUTS[zone];

        // 렌더링된 좌석에 이벤트 리스너 추가 및 상태 반영
        this.seatingElement.querySelectorAll('.seat').forEach(seatElement => {
            const seatId = seatElement.dataset.id;
            
            // 좌석 상태 반영 (taken/selected)
            if (this.seatsState[seatId] === 'taken') {
                seatElement.classList.add('taken');
            } else if (this.seatsState[seatId] === 'selected') {
                seatElement.classList.add('selected');
            }

            // 클릭 이벤트 추가: 팝업을 띄우는 역할
            seatElement.addEventListener('click', () => this.handleSeatClick(seatId, seatElement));
        });
    }

    /**
     * 좌석 클릭 시 처리 로직입니다. 선택된 좌석에 'selected'를 표시하고 팝업을 띄웁니다.
     * @param {string} seatId 클릭된 좌석의 ID
     * @param {HTMLElement} seatElement 클릭된 좌석 DOM 요소
     */
    handleSeatClick(seatId, seatElement) {
        if (this.seatsState[seatId] === 'taken') {
            // 'taken' 좌석에 대한 처리: 예약된 요일을 팝업에 표시하도록 로직을 변경합니다.
            
            this.selectedSeatId = seatId;
            this.modalSeatIdElement.innerText = seatId;
            this.modal.style.display = "block";
            
            // ⭐ 기존 예약된 요일을 모달에 반영합니다.
            this.currentModalDaySelections = new Set(this.seatReservations[seatId]);
            this.updateModalDisplay();

            alert(`이미 예약된 좌석입니다. 예약 요일 수정 모드로 진입합니다.`);
            return;
        }

        // 1. 기존에 선택되었던 좌석의 'selected' 클래스를 해제합니다.
        if (this.selectedSeatId) {
            const prevSeat = document.querySelector(`.seat[data-id="${this.selectedSeatId}"]`);
            if (prevSeat) {
                prevSeat.classList.remove('selected');
                this.seatsState[this.selectedSeatId] = null; // 이전 좌석 상태 초기화
            }
        }
        
        // 2. 새 좌석을 'selected' 상태로 설정
        this.selectedSeatId = seatId;
        this.seatsState[seatId] = 'selected';
        seatElement.classList.add('selected');

        // 3. 팝업 창을 띄우고 상태 초기화
        this.modalSeatIdElement.innerText = seatId;
        this.modal.style.display = "block";
        
        // 4. 모달 상태 초기화: 선택 요일, 버튼 색상 초기화
        this.selectedDay = null;
        this.selectionStatus.innerText = '선택된 요일: 없음';
        this.dayButtonsContainer.querySelectorAll('.day-btn').forEach(btn => {
            btn.classList.remove('day-selected');
        });

        // ⭐ 신규 예약이므로, 임시 선택 Set과 팝업을 초기화합니다.
        this.currentModalDaySelections.clear();
        this.updateModalDisplay(); 
    }

    /**
     * 요일 버튼 클릭 처리 (선택 상태 변경)
     */
    handleDaySelection(button) {
        // 모든 요일 버튼의 선택 표시를 해제
        this.dayButtonsContainer.querySelectorAll('.day-btn').forEach(btn => {
            btn.classList.remove('day-selected');
        });

        // 현재 버튼을 선택 상태로 표시
        button.classList.add('day-selected');
        this.selectedDay = button.dataset.day;
        this.selectionStatus.innerText = `선택된 요일: ${this.selectedDay}`;

        const day = button.dataset.day;

        if (this.currentModalDaySelections.has(day)) {
            // 이미 선택된 요일이면 해제
            this.currentModalDaySelections.delete(day);
        } else {
            // 선택되지 않은 요일이면 추가
            this.currentModalDaySelections.add(day);
        }

        this.updateModalDisplay();
    }

    updateModalDisplay() {
        this.dayButtonsContainer.querySelectorAll('.day-btn').forEach(button => {
            const day = button.dataset.day;
            if (this.currentModalDaySelections.has(day)) {
                button.classList.add('day-selected');
            } else {
                button.classList.remove('day-selected');
            }
        });

        const selectedDaysArray = Array.from(this.currentModalDaySelections).join(', ');
        this.selectionStatus.innerText = `선택된 요일: ${selectedDaysArray || '없음'}`;
    }
    
    /**
     * 요일 선택 확정 처리 (실제 예약 반영)
     */
    confirmDaySelection() {
        if (this.currentModalDaySelections.size === 0) {
            alert("예약할 요일을 최소 하나 이상 선택해야 합니다.");
            return;
        }

        const seatId = this.selectedSeatId;
        
        // 1. 해당 좌석의 예약 요일 전체를 현재 팝업에서 선택된 요일 Set으로 덮어씁니다.
        this.seatReservations[seatId] = new Set(this.currentModalDaySelections);
        
        // 2. 좌석 상태 결정: 요일이 하나라도 선택되어 있으면 'taken'
        if (this.seatReservations[seatId].size > 0) {
             this.seatsState[seatId] = 'taken'; 
        } else {
             this.seatsState[seatId] = null; // 모든 요일이 해제되면 빈 좌석으로 간주
        }
        
        const reservedDaysArray = Array.from(this.seatReservations[seatId]);

        // 3. 모달 닫기 및 화면 갱신
        this.modal.style.display = "none";
        this.currentModalDaySelections.clear(); // 상태 초기화
        this.selectedSeatId = null; // 선택된 좌석 ID 초기화
        this.renderSeats(this.currentZone); // 화면 갱신 
        
        alert(`${seatId} 좌석에 다음 요일 예약이 완료되었습니다: ${reservedDaysArray.join(', ')}`);
    }
}

// 전역에서 접근 가능한 SeatManager 인스턴스 생성
const seatManager = new SeatManager();

// 버튼 클릭 핸들러를 전역 함수로 노출
function changeZone(zone) {
    seatManager.renderSeats(zone);
}

// 초기 로드: 페이지 로드 후 A 구역 렌더링
document.addEventListener('DOMContentLoaded', () => {
    // 테스트용으로 예약된 좌석을 설정하려면 아래 주석을 해제하세요.
    // seatManager.seatsState['A1'] = 'taken';
    // seatManager.seatReservations['A1'].add('Mon');
    // seatManager.seatsState['B30'] = 'taken';
    // seatManager.seatReservations['B30'].add('Tue');
    
    seatManager.renderSeats('A');
});