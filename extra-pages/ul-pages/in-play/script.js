document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-links');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            if (navMenu.style.display === 'flex') {
                navMenu.style.display = 'none';
            } else {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.background = 'var(--primary-pink)';
                navMenu.style.width = '100%';
                navMenu.style.left = '0';
                navMenu.style.top = '110px';
                navMenu.style.zIndex = '100';
            }
        });
    }

    // --- 2. 'One Click Bet' Toggle ---
    const toggleBtn = document.querySelector('.toggle-btn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            if(this.classList.contains('active')) {
                this.style.backgroundColor = '#4caf50'; 
            } else {
                this.style.backgroundColor = '#333'; 
            }
        });
    }

    // --- 3. Left Column Tabs (In-Play, Today, Tomorrow) ---
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            // Logic to filter table would go here based on data-target attribute
        });
    });

    // --- 4. Dummy Bet Slip Functionality ---
    const oddButtons = document.querySelectorAll('.odd-btn');
    const betslipContent = document.getElementById('betslip-content');
    
    oddButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove the empty message if it exists
            const emptyMsg = document.querySelector('.empty-slip-msg');
            if (emptyMsg) emptyMsg.remove();

            // Find the team names based on the row clicked
            const matchRow = this.closest('.match-row');
            const teams = matchRow.querySelectorAll('.team');
            const matchName = `${teams[0].innerText} v ${teams[1].innerText}`;
            
            // Determine if it was a Back (blue) or Lay (pink) bet
            const betType = this.classList.contains('back') ? 'Back' : 'Lay';
            const color = this.classList.contains('back') ? 'var(--light-blue)' : 'var(--light-pink)';

            // Create a new bet slip item
            const slipItem = document.createElement('div');
            slipItem.className = 'slip-item';
            slipItem.style.borderLeftColor = color;
            slipItem.innerHTML = `
                <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                    <span style="color:#0056b3;">${matchName}</span>
                    <strong style="cursor:pointer; color:red;" onclick="this.parentElement.parentElement.remove()">X</strong>
                </div>
                <div>Type: ${betType} | Odds: <strong>${this.innerText}</strong></div>
            `;
            
            // Add to betslip
            betslipContent.appendChild(slipItem);
        });
    });

    // --- 5. Accordion Toggle ---
    const minusIcons = document.querySelectorAll('.icon-minus');
    minusIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            // Find the table/content directly after the header
            const content = this.parentElement.nextElementSibling;
            if (content.style.display === 'none') {
                content.style.display = 'block';
                this.innerText = '⊟';
            } else {
                content.style.display = 'none';
                this.innerText = '⊞';
            }
        });
    });
});