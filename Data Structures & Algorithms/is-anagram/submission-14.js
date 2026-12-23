class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) {
            return false
        }
        const countT = {}
        const countS = {}

        for(let i = 0; i < s.length; i++){
            countT[t[i]] = (countT[t[i]] || 0) + 1
            countS[s[i]] = (countS[s[i]] || 0) + 1
        }

     for (const keys in countS){
        if ( countS[keys]!== countT[keys] ) {
            return false
        }
    }
    return true
    }
}
