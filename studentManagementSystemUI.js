/**
 * 学生信息管理系统 - JavaScript 逻辑
 */

// 存储学生数据的数组
let students = [];
let currentEditId = null;

// DOM 元素
const studentTableBody = document.getElementById('studentTableBody');
const addStudentButton = document.getElementById('addStudentButton');
const studentModal = document.getElementById('studentModal');
const deleteModal = document.getElementById('deleteModal');
const closeModal = document.getElementById('closeModal');
const closeDeleteModal = document.getElementById('closeDeleteModal');
const cancelButton = document.getElementById('cancelButton');
const cancelDeleteButton = document.getElementById('cancelDeleteButton');
const saveButton = document.getElementById('saveButton');
const confirmDeleteButton = document.getElementById('confirmDeleteButton');
const studentForm = document.getElementById('studentForm');
const modalTitle = document.getElementById('modalTitle');
const studentIdInput = document.getElementById('studentId');
const studentNameInput = document.getElementById('studentName');
const studentAgeInput = document.getElementById('studentAge');
const studentMajorInput = document.getElementById('studentMajor');
const editModeInput = document.getElementById('editMode');
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const notification = document.getElementById('notification');

// 保存数据到本地存储
function saveDataToLocalStorage() {
    localStorage.setItem('studentManagementSystemData', JSON.stringify(students));
    console.log('数据已保存到本地存储');
}

// 从本地存储加载数据
function loadDataFromLocalStorage() {
    const savedData = localStorage.getItem('studentManagementSystemData');
    if (savedData) {
        try {
            students = JSON.parse(savedData);
            console.log('已从本地存储加载数据');
        } catch (error) {
            console.error('解析本地存储数据失败:', error);
            // 如果解析失败，使用默认数据
            students = [
                { id: '1001', name: '张三', age: 20, major: '计算机科学' },
                { id: '1002', name: '李四', age: 21, major: '软件工程' },
                { id: '1003', name: '王五', age: 19, major: '数据科学' }
            ];
        }
    } else {
        // 如果本地存储为空，使用默认数据
        students = [
            { id: '1001', name: '张三', age: 20, major: '计算机科学' },
            { id: '1002', name: '李四', age: 21, major: '软件工程' },
            { id: '1003', name: '王五', age: 19, major: '数据科学' }
        ];
    }
    renderStudentTable(students);
}

// 初始化数据
function initData() {
    loadDataFromLocalStorage();
}

// 渲染学生表格
function renderStudentTable(studentList) {
    studentTableBody.innerHTML = '';
    
    if (studentList.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="5" class="empty-state">
                <h3>暂无学生信息</h3>
                <p>点击"添加学生"按钮添加第一条记录</p>
            </td>
        `;
        studentTableBody.appendChild(emptyRow);
        return;
    }
    
    studentList.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.major}</td>
            <td>
                <div class="action-buttons">
                    <button class="edit-button" data-id="${student.id}">编辑</button>
                    <button class="delete-button" data-id="${student.id}">删除</button>
                </div>
            </td>
        `;
        studentTableBody.appendChild(row);
    });
    
    // 添加编辑和删除按钮的事件监听器
    document.querySelectorAll('.edit-button').forEach(button => {
        button.addEventListener('click', handleEditStudent);
    });
    
    document.querySelectorAll('.delete-button').forEach(button => {
        button.addEventListener('click', handleDeleteStudent);
    });
}

// 显示添加学生模态框
function showAddStudentModal() {
    modalTitle.textContent = '添加学生';
    studentForm.reset();
    editModeInput.value = 'false';
    currentEditId = null;
    studentIdInput.disabled = false;
    studentModal.classList.remove('hidden');
}

// 显示编辑学生模态框
function showEditStudentModal(studentId) {
    const student = students.find(s => s.id === studentId);
    if (student) {
        modalTitle.textContent = '编辑学生';
        studentIdInput.value = student.id;
        studentIdInput.disabled = true;
        studentNameInput.value = student.name;
        studentAgeInput.value = student.age;
        studentMajorInput.value = student.major;
        editModeInput.value = 'true';
        currentEditId = studentId;
        studentModal.classList.remove('hidden');
    }
}

// 显示删除确认模态框
function showDeleteModal(studentId) {
    currentEditId = studentId;
    deleteModal.classList.remove('hidden');
}

// 隐藏模态框
function hideModal() {
    studentModal.classList.add('hidden');
    deleteModal.classList.add('hidden');
}

// 处理添加学生
function handleAddStudent(event) {
    event.preventDefault();
    
    const id = studentIdInput.value.trim();
    const name = studentNameInput.value.trim();
    const age = parseInt(studentAgeInput.value);
    const major = studentMajorInput.value.trim();
    
    // 简单验证
    if (!id || !name || isNaN(age) || age <= 0 || !major) {
        showNotification('请填写所有必填字段，且年龄必须为正整数', 'error');
        return;
    }
    
    // 检查学号是否已存在
    if (students.some(s => s.id === id)) {
        showNotification('该学号已存在', 'error');
        return;
    }
    
    // 添加新学生
    students.push({ id, name, age, major });
    renderStudentTable(students);
    saveDataToLocalStorage(); // 保存到本地存储
    hideModal();
    showNotification('学生添加成功', 'success');
}

// 处理编辑学生
function handleEditStudent(event) {
    const studentId = event.target.getAttribute('data-id');
    showEditStudentModal(studentId);
}

// 处理更新学生
function handleUpdateStudent(event) {
    event.preventDefault();
    
    const id = currentEditId;
    const name = studentNameInput.value.trim();
    const age = parseInt(studentAgeInput.value);
    const major = studentMajorInput.value.trim();
    
    // 简单验证
    if (!name || isNaN(age) || age <= 0 || !major) {
        showNotification('请填写所有必填字段，且年龄必须为正整数', 'error');
        return;
    }
    
    // 查找并更新学生
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
        students[index] = { id, name, age, major };
        renderStudentTable(students);
        saveDataToLocalStorage(); // 保存到本地存储
        hideModal();
        showNotification('学生信息更新成功', 'success');
    }
}

// 处理删除学生
function handleDeleteStudent(event) {
    const studentId = event.target.getAttribute('data-id');
    showDeleteModal(studentId);
}

// 确认删除学生
function handleConfirmDelete() {
    students = students.filter(s => s.id !== currentEditId);
    renderStudentTable(students);
    saveDataToLocalStorage(); // 保存到本地存储
    hideModal();
    showNotification('学生删除成功', 'success');
}

// 处理搜索
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        renderStudentTable(students);
        return;
    }
    
    const filteredStudents = students.filter(student => 
        student.id.toLowerCase().includes(searchTerm) ||
        student.name.toLowerCase().includes(searchTerm) ||
        student.major.toLowerCase().includes(searchTerm)
    );
    
    renderStudentTable(filteredStudents);
    
    if (filteredStudents.length === 0) {
        showNotification(`未找到包含 "${searchTerm}" 的学生信息`, 'info');
    }
}

// 显示通知
function showNotification(message, type = 'info') {
    notification.textContent = message;
    notification.className = `notification ${type}`;
    
    // 清除之前添加的所有类
    notification.classList.remove('hidden', 'success', 'error', 'info');
    
    // 添加新的类
    notification.classList.add(type);
    
    // 显示通知
    setTimeout(() => {
        notification.classList.remove('hidden');
    }, 100);
    
    // 3秒后自动隐藏
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}

// 事件监听器
function setupEventListeners() {
    // 添加学生按钮
    addStudentButton.addEventListener('click', showAddStudentModal);
    
    // 模态框关闭按钮
    closeModal.addEventListener('click', hideModal);
    closeDeleteModal.addEventListener('click', hideModal);
    cancelButton.addEventListener('click', hideModal);
    cancelDeleteButton.addEventListener('click', hideModal);
    
    // 保存按钮 - 根据编辑模式执行不同操作
    saveButton.addEventListener('click', (event) => {
        if (editModeInput.value === 'true') {
            handleUpdateStudent(event);
        } else {
            handleAddStudent(event);
        }
    });
    
    // 确认删除按钮
    confirmDeleteButton.addEventListener('click', handleConfirmDelete);
    
    // 搜索功能
    searchButton.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', (event) => {
        if (event.target === studentModal || event.target === deleteModal) {
            hideModal();
        }
    });
    
    // 阻止模态框内容点击事件冒泡
    document.querySelector('.modal-content').addEventListener('click', (event) => {
        event.stopPropagation();
    });
    
    document.querySelector('.confirm-modal').addEventListener('click', (event) => {
        event.stopPropagation();
    });
}

// 初始化应用
function initApp() {
    initData();
    setupEventListeners();
}

// 当页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', initApp);

// 导出函数（用于调试或扩展）
window.studentsApp = {
    addStudent: handleAddStudent,
    updateStudent: handleUpdateStudent,
    deleteStudent: handleDeleteStudent,
    searchStudents: handleSearch,
    getStudents: () => [...students]
};