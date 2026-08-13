const readline = require('readline')
const api = 'http://localhost:3080/v2/projects'

const stopProject = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

stopProject.question((`Qaysi proekt o'chirilsin: `), (javob) => {
    const stop = async () => {
        try {
            const data = await fetch(api)

            if (!data.ok) {
                throw new Error(`Severda xatolik: ${data.status}`)
            }

            const res = await data.json()

            if (res) {
                res.forEach((e) => {
                    if (e.name == javob.trim()) {

                        const stopP = async () => {
                            try {
                                const dataStart = await fetch(api + '/' + e.project_id + '/nodes/stop', {
                                    method: 'POST',
                                    headers: {
                                        'Content-Type': 'application/json'
                                    }
                                })

                                if(dataStart.status == 204) {
                                    console.log(`\n[!] ${e.name} Project da barcha node lar o'chirildi \n`)
                                }
                            } catch (error) {
                                console.log(`Hatolik: ${error.message}`)
                            }
                        }

                        stopP()
                    }
                })
            }
        } catch (error) {
            console.log(error.message)
        }
    }
    stop()

    stopProject.close()
})