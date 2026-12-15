class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */

    minEatingSpeed(piles: number[], h: number): number {
        let max = 0;
        for(const pile of piles) {
            if(pile > max) max = pile;
        }
        
        let best = max;
        let start = 1,
            end =max;

        while(start <= end) {
            const mid = start + (Math.floor((end - start) / 2));
            const t = piles.reduce((acc, currVal) => ((Math.ceil(currVal / mid)) + acc), 0);

            if(t <= h) {
                best = mid;
                end = mid - 1;
            }else {
                start = mid + 1;
            }
        }

        return best;
    }
}
