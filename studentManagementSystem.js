// 学生信息管理系统

// 定义学生类型
class Student {
    constructor(id, name, age, major) {
        this.id = id; // 学号
        this.name = name; // 姓名
        this.age = age; // 年龄
        this.major = major; // 专业
    }
}

// 内存数组存储学生信息
let students = [];

// 添加学生信息
function addStudent(id, name, age, major) {
    // 检查学号是否已存在
    const existingStudent = students.find(student => student.id === id);
    if (existingStudent) {
        console.log(`学号 ${id} 已存在，请使用其他学号。`);
        return false;
    }
    
    // 创建新学生并添加到数组
    const newStudent = new Student(id, name, age, major);
    students.push(newStudent);
    console.log(`学生 ${name} 添加成功！`);
    return true;
}

// 根据学号查询学生信息
function queryStudentById(id) {
    const student = students.find(student => student.id === id);
    if (student) {
        console.log('查询结果：');
        console.log(`学号：${student.id}`);
        console.log(`姓名：${student.name}`);
        console.log(`年龄：${student.age}`);
        console.log(`专业：${student.major}`);
        return student;
    } else {
        console.log(`未找到学号为 ${id} 的学生。`);
        return null;
    }
}

// 根据学号修改学生年龄和专业
function updateStudent(id, age, major) {
    const studentIndex = students.findIndex(student => student.id === id);
    if (studentIndex !== -1) {
        // 更新学生信息
        if (age) students[studentIndex].age = age;
        if (major) students[studentIndex].major = major;
        console.log(`学号 ${id} 的学生信息已更新！`);
        return true;
    } else {
        console.log(`未找到学号为 ${id} 的学生，无法更新信息。`);
        return false;
    }
}

// 根据学号删除学生信息
function deleteStudent(id) {
    const studentIndex = students.findIndex(student => student.id === id);
    if (studentIndex !== -1) {
        const deletedStudent = students.splice(studentIndex, 1);
        console.log(`学号 ${id} 的学生 ${deletedStudent[0].name} 已删除！`);
        return true;
    } else {
        console.log(`未找到学号为 ${id} 的学生，无法删除。`);
        return false;
    }
}

// 显示所有学生信息
function showAllStudents() {
    if (students.length === 0) {
        console.log('当前没有学生信息。');
        return;
    }
    
    console.log('所有学生信息：');
    students.forEach((student, index) => {
        console.log(`--- 学生 ${index + 1} ---`);
        console.log(`学号：${student.id}`);
        console.log(`姓名：${student.name}`);
        console.log(`年龄：${student.age}`);
        console.log(`专业：${student.major}`);
    });
}

// 主程序 - 提供命令行交互
function main() {
    // 引入readline模块用于获取用户输入
    const readline = require('readline');
    
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    
    // 显示菜单
    function showMenu() {
        console.log('\n=== 学生信息管理系统 ===');
        console.log('1. 添加学生');
        console.log('2. 根据学号查询学生');
        console.log('3. 根据学号修改学生信息');
        console.log('4. 根据学号删除学生');
        console.log('5. 显示所有学生信息');
        console.log('0. 退出系统');
        console.log('=====================');
        
        rl.question('请选择操作（输入对应数字）：', handleMenuSelection);
    }
    
    // 处理菜单选择
    function handleMenuSelection(selection) {
        switch (selection) {
            case '1':
                addStudentPrompt();
                break;
            case '2':
                queryStudentPrompt();
                break;
            case '3':
                updateStudentPrompt();
                break;
            case '4':
                deleteStudentPrompt();
                break;
            case '5':
                showAllStudents();
                showMenu();
                break;
            case '0':
                console.log('感谢使用学生信息管理系统，再见！');
                rl.close();
                break;
            default:
                console.log('无效的选择，请重新输入！');
                showMenu();
        }
    }
    
    // 添加学生的交互提示
    function addStudentPrompt() {
        rl.question('请输入学号：', (id) => {
            rl.question('请输入姓名：', (name) => {
                rl.question('请输入年龄：', (ageStr) => {
                    rl.question('请输入专业：', (major) => {
                        const age = parseInt(ageStr);
                        if (isNaN(age)) {
                            console.log('年龄必须是数字，请重新添加！');
                            showMenu();
                            return;
                        }
                        addStudent(id, name, age, major);
                        showMenu();
                    });
                });
            });
        });
    }
    
    // 查询学生的交互提示
    function queryStudentPrompt() {
        rl.question('请输入要查询的学号：', (id) => {
            queryStudentById(id);
            showMenu();
        });
    }
    
    // 修改学生的交互提示
    function updateStudentPrompt() {
        rl.question('请输入要修改的学生学号：', (id) => {
            // 先检查学生是否存在
            const student = students.find(s => s.id === id);
            if (!student) {
                console.log(`未找到学号为 ${id} 的学生！`);
                showMenu();
                return;
            }
            
            console.log(`当前信息：姓名=${student.name}，年龄=${student.age}，专业=${student.major}`);
            
            rl.question('请输入新的年龄（直接回车保留原值）：', (ageStr) => {
                rl.question('请输入新的专业（直接回车保留原值）：', (major) => {
                    const age = ageStr.trim() === '' ? null : parseInt(ageStr);
                    
                    if (ageStr.trim() !== '' && isNaN(age)) {
                        console.log('年龄必须是数字，请重新修改！');
                        showMenu();
                        return;
                    }
                    
                    updateStudent(id, age, major || null);
                    showMenu();
                });
            });
        });
    }
    
    // 删除学生的交互提示
    function deleteStudentPrompt() {
        rl.question('请输入要删除的学生学号：', (id) => {
            deleteStudent(id);
            showMenu();
        });
    }
    
    // 开始程序
    showMenu();
}

// 运行主程序
main();

// 导出函数，便于在其他模块中使用
exports.addStudent = addStudent;
exports.queryStudentById = queryStudentById;
exports.updateStudent = updateStudent;
exports.deleteStudent = deleteStudent;
exports.showAllStudents = showAllStudents;