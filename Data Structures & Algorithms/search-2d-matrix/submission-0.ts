class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const arr = matrix.flat();
        
        return this.findIndex(target, 0, arr.length, arr);
    }

    findIndex(target: number, start: number, end: number, nums: number[]): boolean {
        if(start > end) return false;

        const mid = start + (Math.floor((end - start) / 2));

        if(nums[mid] === target) return true;

        if(target > nums[mid]) return this.findIndex(target, mid+1, end, nums);

        if(target < nums[mid]) return this.findIndex(target, start, mid-1, nums);

        return false;
    }
}
