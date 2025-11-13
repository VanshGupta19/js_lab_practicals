// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DEFINE CLASS SCHEDULE & GET DOM ELEMENTS ---

    // Note: This schedule is for Friday, Nov 7, 2025.
    const classSchedule = [
        {
            id: 'cs101',
            name: 'Data Compression',
            instructor: 'Dr. Gyana',
            time: '09:00 AM - 10:30 AM',
            startTime: new Date('2025-11-07T09:00:00'),
            endTime: new Date('2025-11-07T10:30:00')
        },
        {
            id: 'math202',
            name: 'Computer Networks',
            instructor: 'Ms. Princy Diwan',
            time: '11:00 AM - 12:30 PM',
            startTime: new Date('2025-11-07T11:00:00'),
            endTime: new Date('2025-11-07T12:30:00')
        },
        {
            id: 'phy101',
            name: 'Javascript Lab',
            instructor: 'Ms. Nisha Gongal',
            time: '02:00 PM - 03:30 PM',
            startTime: new Date('2025-11-07T14:00:00'),
            endTime: new Date('2025-11-07T15:30:00')
        },
        {
            id: 'lab404',
            name: 'AIML Speci.',
            instructor: 'Ms. Purva ',
            time: '04:00 PM - 06:00 PM',
            startTime: new Date('2025-11-07T16:00:00'),
            endTime: new Date('2025-11-07T18:00:00')
        }
    ];

    const currentTimeDisplay = document.getElementById('current-time-display');
    const scheduleList = document.getElementById('class-schedule-list');
    

    const countdownTitle = document.getElementById('countdown-title');
    const cdDays = document.getElementById('countdown-days');
    const cdHours = document.getElementById('countdown-hours');
    const cdMinutes = document.getElementById('countdown-minutes');
    const cdSeconds = document.getElementById('countdown-seconds');
    
    const modal = document.getElementById('alert-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    const shownAlerts = new Set();

    function initializeSchedule() {
        scheduleList.innerHTML = ''; 
        classSchedule.forEach(cls => {
            const item = document.createElement('li');
            item.className = 'class-item';
            item.id = cls.id; 
            
            item.innerHTML = `
                <div class="class-details">
                    <h3>${cls.name}</h3>
                    <p><strong>Time:</strong> ${cls.time}</p>
                    <p><strong>Instructor:</strong> ${cls.instructor}</p>
                </div>
                <div class="class-status-badge" id="${cls.id}-status">
                    Upcoming
                </div>
            `;
            scheduleList.appendChild(item);
        });
    }

    function scheduleAllAlerts() {
        const now = new Date();
        classSchedule.forEach(cls => {
            const timeToStart = cls.startTime.getTime() - now.getTime();
            if (timeToStart > 0 && !shownAlerts.has(cls.id)) {
                setTimeout(() => {
                    showClassAlert(cls);
                }, timeToStart);
            }
        });
    }
    function showClassAlert(cls) {
        if (shownAlerts.has(cls.id)) return;
        
        modalTitle.textContent = `${cls.name} is starting!`;
        modalMessage.textContent = `Your class with ${cls.instructor} is beginning now.`;
        modal.style.display = 'block';
        shownAlerts.add(cls.id);
    }
    modalCloseBtn.onclick = () => {
        modal.style.display = 'none';
    };
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };

    function masterUpdate() {
        const now = new Date();
        
        updateCurrentTime(now);

        updateMainCountdown(now);
        
        updateScheduleStatus(now);
    }

    function updateCurrentTime(now) {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            timeZone: 'Asia/Kolkata'
        };
        currentTimeDisplay.textContent = now.toLocaleString('en-IN', options);
    }

    function updateMainCountdown(now) {
        const nextClass = classSchedule.find(cls => cls.startTime > now);
        
        if (!nextClass) {
            countdownTitle.textContent = "All classes are over for today!";
            cdDays.textContent = '0';
            cdHours.textContent = '0';
            cdMinutes.textContent = '0';
            cdSeconds.textContent = '0';
            return;
        }

        countdownTitle.textContent = `Time Until ${nextClass.name}`;
        const totalMs = nextClass.startTime.getTime() - now.getTime();
        
        const seconds = Math.floor((totalMs / 1000) % 60);
        const minutes = Math.floor((totalMs / 1000 / 60) % 60);
        const hours = Math.floor((totalMs / (1000 * 60 * 60)) % 24);
        const days = Math.floor(totalMs / (1000 * 60 * 60 * 24));
        
        cdDays.textContent = days;
        cdHours.textContent = String(hours).padStart(2, '0');
        cdMinutes.textContent = String(minutes).padStart(2, '0');
        cdSeconds.textContent = String(seconds).padStart(2, '0');
    }
    function updateScheduleStatus(now) {
        classSchedule.forEach(cls => {
            const item = document.getElementById(cls.id);
            const statusBadge = document.getElementById(`${cls.id}-status`);
            
            if (now.getTime() >= cls.endTime.getTime()) {
                item.className = 'class-item finished';
                statusBadge.textContent = 'Finished';
            } else if (now.getTime() >= cls.startTime.getTime()) {
                item.className = 'class-item active';
                statusBadge.textContent = 'Active Now';
            } else {
                item.className = 'class-item upcoming';
                statusBadge.textContent = 'Upcoming';
            }
        });
    }


    initializeSchedule(); 
    scheduleAllAlerts();  
    
  
    masterUpdate(); 
    
    setInterval(masterUpdate, 1000);

});