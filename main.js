const { error } = require('console');
const readline = require('readline')
const { getNodes } = require('./modules/getNode.js')
const { openProject } = require('./modules/openProject.js')
const { vlanTrunk } = require('./modules/vlanTrunk.js')
const api = "http://localhost:3080/v2/projects"

const mano = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

mano.question(("fayilingiz nomi: \n"), (javob) => {
    const getData = async () => {
        try {
            const data = await fetch(api)

            if (!data.ok) {
                console.log(`statusda xatolik: ${data.status}`)
            }

            const response = await data.json()

            if (response) {

                console.log("\n----------  gns3 projectdan qidirilmoqda . . .  ----------\n")

                setTimeout(() => {
                    let ID, projectNomi, projectPath, projectStatus, projectFile
                    let topildi = false

                    response.forEach((e) => {

                        if (e.name == javob.trim().toLowerCase()) {
                            topildi = true
                            ID = e.project_id
                            projectNomi = e.name
                            projectPath = e.path
                            projectStatus = e.status
                            projectFile = e.filename
                        }
                    })

                    if (topildi == true) {
                        console.log("\n----------  Project topildi :)  ----------\n")
                        console.log("[!] Project name: ", projectNomi)
                        console.log("[!] Project id: ", ID)
                        console.log("[!] Project path:", projectPath)
                        console.log("[!] Project status: ", projectStatus)
                        console.log("[!] Project filename: ", projectFile)

                        console.log("\n----------  Qurilmalar tekshirilmoqda .  .  .  ----------\n")

                        setTimeout(() => {
                            getNodes(api, ID, projectNomi)
                        }, 2000)

                        setTimeout(() => {
                            if (projectStatus == 'closed') {
                                openProject(api, ID)
                            }
                        }, 2100)

                        setTimeout(() => {
                            vlanTrunk(ID, api)
                        }, 5000)

                    } else {
                        console.log("\n----------  Project topilmadi :(  -----------\n")
                    }


                }, 2000)
            }
        } catch (error) {
            console.log(`GNS3 yoqilmagan: ${error.message}`)
        }
    }

    getData()
    mano.close()
})