// 从数组中筛选出大于10的数字
function filterNumbersGreaterThanTen(numbers) {
    // 使用filter方法筛选出大于10的数字
    return numbers.filter(number => number > 10);
}

// 测试数组
const testArray = [5, 12, 8, 15, 3, 20];

// 调用函数并获取结果
const filteredResult = filterNumbersGreaterThanTen(testArray);

// 输出结果
console.log('原始数组:', testArray);
console.log('大于10的数字:', filteredResult);