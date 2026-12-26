/**
 * @param {number[]} nums
 * @param {number} val
 * @return {number}
 */
 var rem = function(nums,val){
let count = 0;
for(let i=0; i<nums.length; i++){
    if(nums[i] != val){
        nums[count] = nums[i];
        count += 1;
    }
}
return count;
 }
var removeElement = function(nums, val) {

    let k = rem(nums,val);
    return k;
    
};