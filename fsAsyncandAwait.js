import fs from 'fs/promises'

async function syncdata() {
    try {
        await fs.writeFile('pqr.txt','tuesday')

        let data=await fs.readFile('pqr.txt','utf-8')
        console.log(data);

        await fs.appendFile('pqr.txt','new data added')
        
    } catch (error) {
        console.log(error);
        
    }
}