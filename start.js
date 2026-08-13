const readline = require('readline')
const api = 'http://localhost:3080/v2/projects'

const startProject = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

startProject.question(('Qaysi proekt yoqilsin: '), (javob) => {
    const start = async () => {
        try {
            const data = await fetch(api)

            if (!data.ok) {
                throw new Error(`Severda xatolik: ${data.status}`)
            }

            const res = await data.json()

            if (res) {
                res.forEach((e) => {
                    if (e.name == javob.trim()) {

                        const startP = async () => {
                            try {
                                const dataStart = await fetch(api + '/' + e.project_id + '/nodes/start', {
                                    method: 'POST',
                                    headers: {
                                        'Content-Type': 'application/json'
                                    }
                                })

                                if(dataStart.status == 204) {
                                    console.log(`\n[!] ${e.name} Project da barcha node lar yoqildi\n`)
                                }
                            } catch (error) {
                                console.log(`Hatolik: ${error.message}`)
                            }
                        }

                        startP()
                    }
                })
            }
        } catch (error) {
            console.log(error.message)
        }
    }
    start()

    startProject.close()
})