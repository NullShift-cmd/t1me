const api = 'http://localhost:3080/v2/projects/8d5b3dcd-908b-48c4-8468-d14c6711a048/nodes/492bdf57-7d5d-46d5-b57f-21aa8267e605/files/configs/i1_startup-config.cfg'

const updateConfig = async (newConfigText) => {
    try {
        const response = await fetch(api, {
            method: 'POST', // yoki 'PUT'
            headers: {
                'Content-Type': 'text/plain'
            },
            body: newConfigText
        })

        if (response.ok) {
            console.log("Config muvaffaqiyatli yangilandi!")
        } else {
            console.error("Xatolik:", response.status)
        }
    } catch (error) {
        console.error("Ulanishda xatolik:", error.message)
    }
}

updateConfig('show running-config')