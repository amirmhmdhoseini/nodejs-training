const fs = require('fs/promises')
const papa = require('papaparse')

async function readFile(path) {
    try {
        const result = await fs.readFile(path, 'utf8')

        const jsonResult = papa.parse(result, {
            download: false
        })

        return jsonResult

    } catch (err) {
        console.log(err)
    }
}

async function main() {
    const test = await readFile('csvFiles/car.csv')
    console.log(test)
}

main()
