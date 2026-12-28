class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
      if (s.length !== t.length){
        return false
      }  
      const countT = {}
      const countS = {}
    
    for(let i = 0; i<s.length; i++){
      countT[s[i]] = (countT[s[i]] || 0) + 1  
      countS[t[i]] = (countS[t[i]] || 0) + 1  
    }
    for (const key in countT){
        if(countT[key] !== countS[key]){
            return false
        }
    }
    return true
    }
}
