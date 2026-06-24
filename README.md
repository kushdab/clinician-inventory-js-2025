# clinician-inventory-js-2025

A lightweight, client-side inventory management system designed for rural dispensaries and clinics. 

### Features
- **Batch Tracking:** Log specific medicine batch numbers and quantities.
- **Automated Expiry Notifications:** Visual flags for items that are expired or expiring within 90 days.
- **Local Storage:** No backend required; data persists in the browser's local storage.
- **Offline Capable:** Works as a standalone HTML/JS utility.

### Installation
1. Download the files.
2. Create an `index.html` file and include `<script src="inventory.js"></script>` in the body.
3. Open `index.html` in any modern web browser.

### Usage
- Enter the medicine details in the form.
- The table automatically sorts by the closest expiry date.
- Warning banners will appear if medicines require urgent attention.