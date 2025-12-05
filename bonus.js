/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */

var findKthPositive = function (arr, k) {
    for (let i = 0; i < arr.length; i++) {

        if (arr[i] <= k) {
            k++;
        }
        else
            break;
    }
    return k;
};
//Input: arr = [2,3,4,7,11], k = 5 Output: 9
//Input: arr = [1,2,3,4], k = 2    Output: 6
console.log(findKthPositive([2, 3, 4, 7, 11], 5))
console.log(findKthPositive([1, 2, 3, 4], 2));