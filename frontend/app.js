const API_URL = '/api';
let inventoryData = [];

// DOM Elements
const inventoryModal = document.getElementById('inventory-modal');
const inventoryForm = document.getElementById('inventory-form');
const modalTitle = document.getElementById('modal-title');
const itemIdInput = document.getElementById('item-id');
const inventoryBody = document.getElementById('inventory-body');

async function init() {
  await fetchStats();
  await fetchInventory();
  checkDBStatus();
}

async function fetchStats() {
  try {
    const res = await fetch(`${API_URL}/stats`);
    const data = await res.json();
    
    document.getElementById('stat-total-items').textContent = data.totalCount;
    document.getElementById('stat-total-value').textContent = new Intl.NumberFormat('vi-VN').format(data.totalValue) + ' đ';
    document.getElementById('stat-low-stock').textContent = data.lowStockCount;
  } catch (err) {
    console.error('Failed to fetch stats', err);
  }
}

async function fetchInventory() {
  try {
    const res = await fetch(`${API_URL}/inventory`);
    inventoryData = await res.json();
    renderInventory();
  } catch (err) {
    console.error('Failed to fetch inventory', err);
    inventoryBody.innerHTML = '<tr><td colspan="7" class="loading" style="color:var(--danger)">Lỗi kết nối Server!</td></tr>';
  }
}

function renderInventory() {
  if (inventoryData.length === 0) {
    inventoryBody.innerHTML = '<tr><td colspan="7" class="loading">Không có dữ liệu trong kho.</td></tr>';
    return;
  }

  inventoryBody.innerHTML = inventoryData.map(item => `
    <tr>
      <td style="color: grey;">#${item.item_code}</td>
      <td><div style="width:40px;height:40px;background:#333;border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:0.7rem;">IMG</div></td>
      <td><strong style="color:var(--gold)">${item.name}</strong><br><small style="color:var(--text-dim)">NCC: ${item.supplier || 'N/A'}</small></td>
      <td>${item.category}</td>
      <td style="font-weight:600;">${item.quantity}</td>
      <td>${new Intl.NumberFormat('vi-VN').format(item.unit_price)} đ</td>
      <td>
        <div style="display:flex; justify-content: space-between; align-items: center;">
          <span class="tag ${item.quantity > 10 ? 'tag-success' : 'tag-warning'}">
            ${item.quantity > 10 ? 'Còn hàng' : 'Sắp hết'}
          </span>
          <div class="action-btns">
            <button class="btn-icon" onclick="openEditModal(${item.id})">✏️</button>
            <button class="btn-icon" onclick="deleteItem(${item.id})">🗑️</button>
          </div>
        </div>
      </td>
    </tr>
  `).join('');
}

// Modal Logic
function openAddModal() {
  modalTitle.textContent = 'Thêm Vật Phẩm Mới';
  inventoryForm.reset();
  itemIdInput.value = '';
  inventoryModal.classList.add('active');
}

window.openEditModal = (id) => {
  const item = inventoryData.find(i => i.id === id);
  if (!item) return;

  modalTitle.textContent = 'Sửa Vật Phẩm';
  itemIdInput.value = item.id;
  document.getElementById('item-code').value = item.item_code;
  document.getElementById('item-name').value = item.name;
  document.getElementById('item-category').value = item.category || '';
  document.getElementById('item-supplier').value = item.supplier || '';
  document.getElementById('item-quantity').value = item.quantity;
  document.getElementById('item-price').value = item.unit_price;
  
  inventoryModal.classList.add('active');
};

function closeModal() {
  inventoryModal.classList.remove('active');
}

inventoryForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = itemIdInput.value;
  const data = {
    item_code: document.getElementById('item-code').value,
    name: document.getElementById('item-name').value,
    category: document.getElementById('item-category').value,
    supplier: document.getElementById('item-supplier').value,
    quantity: parseInt(document.getElementById('item-quantity').value),
    unit_price: parseInt(document.getElementById('item-price').value)
  };

  try {
    const method = id ? 'PUT' : 'POST';
    const url = id ? `${API_URL}/inventory/${id}` : `${API_URL}/inventory`;
    
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (res.ok) {
      closeModal();
      await fetchInventory();
      await fetchStats();
    } else {
      const text = await res.text();
      try {
        const errData = JSON.parse(text);
        alert(`Lỗi: ${errData.details || errData.error || 'Không thể lưu dữ liệu'}`);
      } catch (e) {
        console.error('Non-JSON error response:', text);
        alert(`Lỗi Server (HTML): ${text.substring(0, 100)}...`);
      }
    }
  } catch (err) {
    console.error('Error saving item', err);
    alert(`Lỗi kết nối hoặc lỗi Javascript: ${err.message}`);
  }
});

window.deleteItem = async (id) => {
  if (!confirm('Bạn có chắc chắn muốn xóa vật phẩm này?')) return;

  try {
    const res = await fetch(`${API_URL}/inventory/${id}`, { method: 'DELETE' });
    if (res.ok) {
      await fetchInventory();
      await fetchStats();
    }
  } catch (err) {
    console.error('Error deleting item', err);
  }
};

// Event Listeners
document.querySelector('.btn-primary').addEventListener('click', openAddModal);
document.getElementById('close-modal').addEventListener('click', closeModal);
document.getElementById('btn-cancel').addEventListener('click', closeModal);

function checkDBStatus() {
  const statusEl = document.getElementById('db-status');
  fetch(`${API_URL}/inventory`)
    .then(() => {
      statusEl.textContent = 'Trực tuyến';
      statusEl.style.color = 'var(--success)';
    })
    .catch(() => {
      statusEl.textContent = 'Ngoại tuyến';
      statusEl.style.color = 'var(--danger)';
    });
}

// Initial load
document.addEventListener('DOMContentLoaded', init);
