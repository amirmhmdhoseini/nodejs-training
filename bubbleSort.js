let arrayToSort = [4,6,2,6,8,3,2,67,9]

// expected to be [2,2,3,4,6,6,8,9,67]

function bubbleSort(array){
    for(let i = 0 ; i < array.length ; i++){
        for (let j = 0 ; j < array.length ; j++){
            if(array[i] < array[j]){
                let temp = array[i]
                array[i] = array[j]
                array[j] = temp
            }
        }
    }
    return array
}
console.log(bubbleSort(arrayToSort))