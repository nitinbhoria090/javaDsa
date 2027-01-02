/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let firstmax = -1;
    let secondmax = -1;

    let str = s.split("");

    for(let st of str){
        if(st>="0" && st<="9"){
            let num = Number(st)
            if(num>firstmax){
                secondmax = firstmax;
                firstmax = num;
            }
            else if(num>secondmax && num<firstmax){
                secondmax = num;
            }
        }
    }
    return secondmax;
    
};