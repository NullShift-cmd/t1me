const openProject = async (api, ID) => {

    console.log("\n----------  Project ochilmoqda . . .  ----------\n")

    try {

        const openData = await fetch(api + '/' + ID + '/' + 'open', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        })

        if (!openData.ok) {
            throw new Error("Serverda hatolik: ", openData.status)
        }

        const responseData = await openData.json()

        if (responseData) {
            console.log(`[!] Proekt muvaffaqiyatli ochildi`)
            console.log(`[!] Status: ${responseData.status}`)
            console.log(`\n----------  Node configuratsiya olinmoqda . . .  ----------\n`)
        }

    } catch (eroor) {
        console.log("xatolik: ", eroor.message)
    }
}

module.exports = { openProject }