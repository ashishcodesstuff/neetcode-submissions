class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights: number[]): number {
        const stack: number[] = [];
        const len: number = heights.length;
        let max_area: number = 0;

        for(let i = 0; i <= len; i++) {
            const curr_h = i === len ? 0 : heights[i];
            while(stack.length && curr_h < heights[stack[stack.length - 1]]) {
                const h: number = heights[stack.pop()!];
                let l: number = 0;
                if(stack.length) {
                    l = stack[stack.length - 1];
                }else {
                    l = -1;
                }
                const width: number = (i - l - 1);
                max_area = Math.max(max_area, (h * width));
            }

            stack.push(i);
        }

        return max_area;
    }
}
