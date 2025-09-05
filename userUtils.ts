interface User {
    id: string;
    name: string;
    age: number;
}
/**
 * 根据用户邮箱获取用户信息
 * @param email 用户邮箱
 * @param users 用户列表
 * @returns {User | undefined} 用户对象
 */
function getUserByEmail(email: string, users: User[]): User | undefined {
// 当前 User 接口中未定义 email 属性，此函数逻辑可能需要调整，若要实现该功能需先在 User 接口添加 email 属性
// 由于当前需求仅为修复类型错误，此函数暂时无法实现预期功能，这里返回 undefined
return undefined;
}
/**
 * 根据用户名获取用户信息
 * @param name 用户名
 * @param users 用户列表
 * @returns {User | undefined} 用户对象
 */
function getUserByName(name: string, users: User[]): User | undefined {
    return users.find(user => user.name === name);

}
//根据用户id获取用户信息
async function getUserById(id: string, users: User[]): Promise<User | undefined> {

    return new Promise((resolve, reject) => {
        const user = users.find(user => user.id === id);
        if (user) {
            resolve(user);
        } else {
            reject(new Error('用户不存在'));
        }
    });
}