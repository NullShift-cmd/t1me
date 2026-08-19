const vlanTrunk = async (ID, api) => {
    try {
        const response = await fetch(api + '/' + ID + '/nodes')

        if (!response.ok) {
            console.error("Xatolik:", response.status)   
        }

        const res = await response.json()

        if (res) {
            res.forEach(e => {
                for (let i = 0; i < 100; i++) {
                    if (e.name.includes(`Switch${i}`)) {
                        const getConfig = async () => {
                            try {
                                const getConf = await fetch(api + '/' + ID + '/nodes/' + e.node_id + `/files/configs/i${i}_startup-config.cfg`)

                                if (!getConf.ok) {
                                    throw new Error(`Xatolik serverda: ${getConf.status}`)
                                }

                                const resp = await getConf.text()

                                if (resp) {
                                    if (resp.includes(`Switch${i}`)) {
                                        console.log(`\n[*]  Switch${i} ning vlan lari va trunk lari  [*]\n`)


                                        for (let port = 0; port < 16; port++) {

                                            // 2-SIKL: Barcha VLAN raqamlari bo'ylab (1 dan 4094 gacha)
                                            for (let vlan = 1; vlan <= 4094; vlan++) {
                                                const findinterface = `interface FastEthernet1/${port}\n switchport trunk native vlan ${vlan}\n switchport mode trunk\n!`
                                                const findVlan = `interface FastEthernet1/${port}\n switchport access vlan ${vlan}\n!`


                                                if (resp.includes(findinterface)) {
                                                    console.log(findinterface)
                                                    break // VLAN topilgach, ushbu port uchun keyingi VLAN-larni izlashni to'xtatadi
                                                }
                                                if (resp.includes(findVlan)) {
                                                    console.log(findVlan)
                                                    break
                                                }
                                            }

                                        }

                                    }
                                }
                            } catch (error) {
                                console.log(`Xatolik: ${error.message}`)
                            }
                        }

                        getConfig()
                    }
                }


            });
        }
    } catch (error) {
        console.error("Ulanishda xatolik:", error.message)
    }
}




module.exports = { vlanTrunk }