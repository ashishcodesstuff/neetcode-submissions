class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        return this.findIndex(target, 0, nums.length-1, nums);
    }

    findIndex(target: number, start: number, end: number, nums: number[]): number {
        if(start > end) return -1;

        const mid = start + (Math.floor((end - start) / 2));

        if(nums[mid] === target) return mid;

        if(target > nums[mid]) return this.findIndex(target, mid+1, end, nums);

        if(target < nums[mid]) return this.findIndex(target, start, mid-1, nums);

        return -1;
    }
}
