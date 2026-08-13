const getNodes = async (api, ID, projectNomi) => {
    try {
        const nodeApi = api + "/" + ID + "/nodes"

        const dataNode = await fetch(nodeApi)

        if (!dataNode.ok) {
            console.log("\n-----------  Qurilma larni topib bo'lmadi :(  ----------\n", dataNode.status)
        }

        const responseNode = await dataNode.json()

        if (responseNode) {

            let numberSwitch = 0
            let numberPC = 0
            let numberRouter = 0

            responseNode.forEach((e) => {
                const SWITCH = e.name.slice(0, 6)
                const PC = e.name.slice(0, 2)
                const ROUTER = e.name.slice(0, 1)

                if (SWITCH == "Switch") {
                    numberSwitch += 1
                } else if (PC == "PC") {
                    numberPC += 1
                } else if (ROUTER == "R") {
                    numberRouter += 1
                }
            })

            console.log(`[!] ${projectNomi} projectida ${responseNode.length}ta qurulma bor`)
            console.log(`[!] Switch lar soni: ${numberSwitch}`)
            console.log(`[!] PC lar soni: ${numberPC} `)
            console.log(`[!] Router lar soni: ${numberRouter}`)

        }
    } catch (error) {
        console.log("\n----------- Qurilma larni topib bo'lmadi :(  ----------\n")
    }

}



module.exports = { getNodes }