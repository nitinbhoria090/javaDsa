/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canThreePartsEqualSum = function (arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];

    }
    let i = 0;
    let j = arr.length - 1;

    let target = sum / 3;
    let left = arr[i];
    let right = arr[j];

    while (i + 1 < j) {
        if (left == target && right == target) {
            return true;
        }
        if (left != target) {
            i++;
            left += arr[i];
        }
        if (right != target) {
            j--;
            right += arr[j];
        }
    }
    return false;
};