/**
 * clinician-inventory-js-2025
 * Core logic for medicine batch tracking and expiry alerts
 */

class InventoryManager {
    constructor() {
        this.medicines = JSON.parse(localStorage.getItem('clinician_inventory')) || [];
        this.initDOM();
        this.render();
    }

    initDOM() {
        // Create basic UI elements via JS for a truly portable single-file script approach
        const app = document.getElementById('app') || document.body;
        app.innerHTML = `
            <div style="font-family: sans-serif; max-width: 800px; margin: 20px auto; padding: 20px; border: 1px solid #ccc; border-radius: 8px;">
                <h2>🏥 Rural Clinic Medicine Tracker</h2>
                
                <form id="medForm" style="display: grid; gap: 10px; margin-bottom: 20px; background: #f9f9f9; padding: 15px; border-radius: 5px;">
                    <input type="text" id="medName" placeholder="Medicine Name (e.g. Paracetamol)" required style="padding: 8px;">
                    <input type="text" id="batchNum" placeholder="Batch Number" required style="padding: 8px;">
                    <input type="date" id="expiryDate" required style="padding: 8px;">
                    <input type="number" id="quantity" placeholder="Quantity" required style="padding: 8px;">
                    <button type="submit" style="background: #007bff; color: white; border: none; padding: 10px; cursor: pointer; border-radius: 4px;">Add to Inventory</button>
                </form>

                <div id="alerts"></div>

                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="background: #eee; text-align: left;">
                            <th style="padding: 10px; border: 1px solid #ddd;">Medicine</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Batch</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Expiry</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Qty</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Status</th>
                            <th style="padding: 10px; border: 1px solid #ddd;">Action</th>
                        </tr>
                    </thead>
                    <tbody id="inventoryBody"></tbody>
                </table>
            </div>
        `;

        document.getElementById('medForm').addEventListener('submit', (e) => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();
        const newItem = {
            id: Date.now(),
            name: document.getElementById('medName').value,
            batch: document.getElementById('batchNum').value,
            expiry: document.getElementById('expiryDate').value,
            quantity: document.getElementById('quantity').value,
        };

        this.medicines.push(newItem);
        this.save();
        this.render();
        e.target.reset();
    }

    deleteItem(id) {
        this.medicines = this.medicines.filter(m => m.id !== id);
        this.save();
        this.render();
    }

    save() {
        localStorage.setItem('clinician_inventory', JSON.stringify(this.medicines));
    }

    checkStatus(expiryStr) {
        const today = new Date();
        const expiry = new Date(expiryStr);
        const diffTime = expiry - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) return { label: 'EXPIRED', color: '#dc3545', alert: true };
        if (diffDays <= 90) return { label: 'EXPIRING SOON', color: '#ffc107', alert: true };
        return { label: 'HEALTHY', color: '#28a745', alert: false };
    }

    render() {
        const tbody = document.getElementById('inventoryBody');
        const alertDiv = document.getElementById('alerts');
        tbody.innerHTML = '';
        alertDiv.innerHTML = '';

        let criticalAlerts = 0;

        this.medicines.sort((a, b) => new Date(a.expiry) - new Date(b.expiry)).forEach(item => {
            const status = this.checkStatus(item.expiry);
            if (status.alert) criticalAlerts++;

            const row = document.createElement('tr');
            row.innerHTML = `
                <td style="padding: 10px; border: 1px solid #ddd;">${item.name}</td>
                <td style="padding: 10px; border: 1px solid #ddd;">${item.batch}</td>
                <td style="padding: 10px; border: 1px solid #ddd;">${item.expiry}</td>
                <td style="padding: 10px; border: 1px solid #ddd;">${item.quantity}</td>
                <td style="padding: 10px; border: 1px solid #ddd; color: white; background: ${status.color}; font-weight: bold; font-size: 0.8rem; text-align: center;">${status.label}</td>
                <td style="padding: 10px; border: 1px solid #ddd;"><button onclick="window.inventory.deleteItem(${item.id})" style="color: red; cursor: pointer;">Delete</button></td>
            `;
            tbody.appendChild(row);
        });

        if (criticalAlerts > 0) {
            alertDiv.innerHTML = `<div style="padding: 10px; margin-bottom: 15px; background: #fff3cd; border-left: 5px solid #ffc107;">
                <strong>⚠️ Warning:</strong> You have ${criticalAlerts} item(s) expired or expiring within 90 days.
            </div>`;
        }
    }
}

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
    window.inventory = new InventoryManager();
});