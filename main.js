(function() {
    const draftTargetDate = new Date('2026-03-30T00:00:00').getTime();
    function updateDraftCountdown() {
        const now = new Date().getTime();
        const distance = draftTargetDate - now;
        if (distance < 0) {
                document.getElementById('draft-days-tens').textContent = '0';
                document.getElementById('draft-days-ones').textContent = '0';
                document.getElementById('draft-hours-tens').textContent = '0';
                document.getElementById('draft-hours-ones').textContent = '0';
                document.getElementById('draft-minutes-tens').textContent = '0';
                document.getElementById('draft-minutes-ones').textContent = '0';
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

            const daysStr = String(days).padStart(2, '0');
            const hoursStr = String(hours).padStart(2, '0');
            const minutesStr = String(minutes).padStart(2, '0');

            document.getElementById('draft-days-tens').textContent = daysStr[0];
            document.getElementById('draft-days-ones').textContent = daysStr[1];
            document.getElementById('draft-hours-tens').textContent = hoursStr[0];
            document.getElementById('draft-hours-ones').textContent = hoursStr[1];
            document.getElementById('draft-minutes-tens').textContent = minutesStr[0];
            document.getElementById('draft-minutes-ones').textContent = minutesStr[1];
        }
        updateDraftCountdown();
        setInterval(updateDraftCountdown, 1000);
    })();