class DataProcessor {
    constructor() {

    }

    filter_data(data, filter_function) {
        const result = []
        for (let i = 0; i < data.length; i++) {
            //use the filter function and push into results array
            if (filter_function(data[i])) {
                result.push(data[i])
            }
        }

        return result;
    }

    transform_data(data, transformation_function) {
        const result = []
        for (let i = 0; i < data.length; i++) {
            //use the transformation function and push results in the array
            result.push(transformation_function(data[i]))
        }
        return result
    }
    //calculate sum
    sum_data(data) {
        let result = 0;
        for (let i = 0; i < data.length; i++) {
            result += data[i]
        }
        return result;
    }
    //calculate average
    calculate_average(data) {
        const sum = this.sum_data(data);
        return sum / data.length
    }

    find_max(data) {
        let max = 0;
        for (let i = 0; i < data.length; i++) {
            //check whether data[i] is bigger than max if so change max into data[i]
            if (data[i] > max) {
                max = data[i];
            }
        }
        return max;
    }

    find_min(data) {
        let min = data[0];
        for (let i = 0; i < data.length; i++) {
            //check if data is smaller than min if so change min
            if (data[i] < min) {
                min = data[i];
            }
        }
        return min;
    }
}
//test cases

const data_processor = new DataProcessor();

const data = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const filtered_data = data_processor.filter_data(data, (x) => { return x % 2 === 0 })
console.log("filtered data", filtered_data) // [2,4,6,8]

const data2 = [1, 2, 3, 4, 5]
const transformed_data = data_processor.transform_data(data2, (x) => { return x * 2 })
console.log("transformed data", transformed_data) //[2,4,6,8,10]

const data3 = [10, 20, 30, 40, 50];
const totalSum = data_processor.sum_data(data3);
console.log("Sum Of Data", totalSum) //=150
const average = data_processor.calculate_average(data3)
console.log("average:", average) //=30

const data4 = [15, 5, 35, 25, 45];
const max_value = data_processor.find_max(data4); //=45
console.log("maximum value", max_value)
const min_value = data_processor.find_min(data4) //=5
console.log("Minimum Value", min_value)