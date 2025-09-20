const availableTables = [
  { number: 1 }, { number: 2 }, { number: 3 },
  { number: 4 }, { number: 5 }, { number: 6 },
  { number: 7 }, { number: 8 }, { number: 9 },
  { number: 10 }, { number: 11 }, { number: 12 }
];

const reservations = [];

document.addEventListener('DOMContentLoaded', () => {
  renderTables();
  document.getElementById('reserveButton').addEventListener('click', reserveTable);
  document.getElementById('reportButton').addEventListener('click', generateReport);
});

function renderTables() {
  const availableTablesDiv = document.getElementById('availableTables');
  const occupiedTablesDiv = document.getElementById('occupiedTables');

  availableTablesDiv.innerHTML = '';
  occupiedTablesDiv.innerHTML = '';

  availableTables.forEach(table => {
    const isReserved = reservations.some(res => res.number === table.number);
    if (!isReserved) {
      const tableDiv = document.createElement('div');
      tableDiv.className = 'table';
      tableDiv.innerHTML = `<img src="mesas.jpg" alt="Mesa ${table.number}"><div class="table-name">Mesa ${table.number}</div>`;

      const reserveBtn = document.createElement('button');
      reserveBtn.textContent = 'Reservar';
      reserveBtn.onclick = () => reserveTableByNumber(table.number);
      tableDiv.appendChild(reserveBtn);

      availableTablesDiv.appendChild(tableDiv);
    }
  });

  reservations.forEach(res => {
    const tableDiv = document.createElement('div');
    tableDiv.className = 'table';
    tableDiv.innerHTML = `<img src="mesas.jpg" alt="Mesa ${res.number}"><div class="table-name">Mesa ${res.number}</div>`;

    const releaseBtn = document.createElement('button');
    releaseBtn.textContent = 'Liberar';
    releaseBtn.onclick = () => releaseTable(res.number, res.dateTime);
    tableDiv.appendChild(releaseBtn);

    occupiedTablesDiv.appendChild(tableDiv);
  });
}

function reserveTable() {
  const customerName = document.getElementById('customerName').value.trim();
  const tableNumber = parseInt(document.getElementById('tableNumber').value);
  const reservationDateTime = document.getElementById('reservationDateTime').value;

  if (!customerName || isNaN(tableNumber) || !reservationDateTime) {
    alert('Por favor ingresar nombre, número de mesa y fecha/hora.');
    return;
  }

  if (!availableTables.some(t => t.number === tableNumber)) {
    alert('Número de mesa no válido.');
    return;
  }

  const newDate = new Date(reservationDateTime);
  const conflict = reservations.some(r => {
    if (r.number === tableNumber) {
      const existingDate = new Date(r.dateTime);
      const diffHours = Math.abs((newDate - existingDate) / (1000 * 60 * 60));
      return diffHours < 3;
    }
    return false;
  });

  if (conflict) {
    alert("La mesa ya está reservada en ese horario. Debes esperar al menos 3 horas.");
    return;
  }

  reservations.push({ number: tableNumber, customer: customerName, dateTime: reservationDateTime });
  clearInputs();
  renderTables();
}

function reserveTableByNumber(tableNumber) {
  const customerName = document.getElementById('customerName').value.trim();
  const reservationDateTime = document.getElementById('reservationDateTime').value;

  if (!customerName || !reservationDateTime) {
    alert('Por favor, ingresa nombre y fecha/hora.');
    return;
  }

  const newDate = new Date(reservationDateTime);
  const conflict = reservations.some(r => {
    if (r.number === tableNumber) {
      const existingDate = new Date(r.dateTime);
      const diffHours = Math.abs((newDate - existingDate) / (1000 * 60 * 60));
      return diffHours < 3;
    }
    return false;
  });

  if (conflict) {
    alert("La mesa ya está reservada en ese horario. Debes esperar al menos 3 horas.");
    return;
  }

  reservations.push({ number: tableNumber, customer: customerName, dateTime: reservationDateTime });
  clearInputs();
  renderTables();
}

function releaseTable(tableNumber, dateTime) {
  const index = reservations.findIndex(r => r.number === tableNumber && r.dateTime === dateTime);
  if (index !== -1) {
    reservations.splice(index, 1);
    renderTables();
  }
}

function generateReport() {
  const reportOutput = document.getElementById('reportOutput');
  reportOutput.textContent = '📋 Reporte de Reservas Actuales:\n\n';

  if (reservations.length === 0) {
    reportOutput.textContent += 'No hay reservas actuales.';
    return;
  }

  reservations.forEach(res => {
    const dateObj = new Date(res.dateTime);
    const formattedDate = dateObj.toLocaleDateString('es-ES');
    const formattedTime = dateObj.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    });

    reportOutput.textContent += 
      `Mesa ${res.number} - Reservada por: ${res.customer} - Fecha: ${formattedDate} - Hora: ${formattedTime}\n`;
  });
}

function clearInputs() {
  document.getElementById('customerName').value = '';
  document.getElementById('tableNumber').value = '';
  document.getElementById('reservationDateTime').value = '';
}
