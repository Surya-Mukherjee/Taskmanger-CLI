import readline from 'readline';
import fs, { readFile, readFileSync, writeFile } from 'fs';

const r1= readline.createInterface({
    input:process.stdin,
    output:process.stdout
})


let name
r1.on("line",(data)=>{
    const[command,...arg]=data.split(" ");//for example add eating banana ,command=add,arg=["eating","banana"]
    

    if(command.toLowerCase()=="create"){
       
        writeFile(`./${arg}.json`,"[]",{flag:'wx'},(err,result)=>{  // async writeFile
            if(err){
                console.log(err);
                return 
            }
            else{
                 return 
            }
        })
    } 
    else if (command.toLowerCase() === 'add') {
        name=arg[0];
       
        const argument = arg.slice(1).join(' ');
       console.log
       
        const data = JSON.parse(readFileSync(`./${name}.json`, 'utf-8'));
        const nextid=data.length==0?1:Math.max(...data.map(task=>task.id))+1
         const task = {
            id: nextid,
            task: `${argument}`,
            progress: '',
            createdAt: new Date().toLocaleString(),
            updatedAt: new Date().toLocaleString()
        };

        data.push(task);
        writeFile(`./${name}.json`, JSON.stringify(data, null, 2), { flag: 'w' }, (err,result) => {
            if (err) {
                console.error(err);
            }
        });
    } else if (command.toLowerCase() === 'start') {
        name=arg[0]
        const data = JSON.parse(readFileSync(`./${name}.json`, 'utf-8'));
        const task = data.find((task) => task.id == arg[1]);
        const index = data.findIndex((t) => t.id == arg[1]);
        if (task && index !== -1) {
            task.progress = 'start';
            task.updatedAt = new Date().toLocaleString();
            data[index] = task;
            writeFile(`./${name}.json`, JSON.stringify(data, null, 2), { flag: 'w' }, (err) => {
                if (err) {
                    console.error(err);
                }
            });
        }
    } else if (command.toLowerCase() === 'complete') {
        name=arg[0]
        
        const data = JSON.parse(readFileSync(`./${name}.json`, 'utf-8'));
        const task = data.find((task) => task.id == arg[1]);
        const index = data.findIndex((t) => t.id == arg[1]);
        if (task && index !== -1) {
            task.progress = 'complete';
            task.updatedAt = new Date().toLocaleString();
            data[index] = task;
            writeFile(`./${name}.json`, JSON.stringify(data, null, 2), { flag: 'w' }, (err) => {
                if (err) {
                    console.error(err);
                }
            });
        }
    } else if (command.toLowerCase() === 'pending') {
        name=arg[0]
        const data = JSON.parse(readFileSync(`./${name}.json`, 'utf-8'));
        const task = data.find((task) => task.id == arg[1]);
        const index = data.findIndex((t) => t.id == arg[1]);
        if (task && index !== -1) {
            task.progress = 'pending';
            task.updatedAt = new Date().toLocaleString();
            data[index] = task;
            writeFile(`./${name}.json`, JSON.stringify(data, null, 2), { flag: 'w' }, (err) => {
                if (err) {
                    console.error(err);
                }
            });
        }
    } else if (command.toLowerCase() === 'listall') {
        name=arg[0]
        const data = JSON.parse(readFileSync(`./${name}.json`, 'utf-8'));
        const task = data.map(({ task, progress }) => ({ task, progress }));
        console.log(task);
    } else if (command.toLowerCase() === 'list--c') {
        name=arg[0]
        const data = JSON.parse(readFileSync(`./${name}.json`, 'utf-8'));
        const task = data
            .filter((item) => item.progress == 'complete')
            .map(({ task, progress }) => ({ task, progress }));
        console.log(task);
    } else if (command.toLowerCase() === 'list--s') {
        name=arg[0]
        const data = JSON.parse(readFileSync(`./${name}.json`, 'utf-8'));
        const task = data
            .filter((item) => item.progress == 'start')
            .map(({ task, progress }) => ({ task, progress }));
        console.log(task);
    }else if (command.toLowerCase() === 'list--p') {
        name=arg[0]
        const data = JSON.parse(readFileSync(`./${name}.json`, 'utf-8'));
        const task = data
            .filter((item) => item.progress == 'pending')
            .map(({ task, progress }) => ({ task, progress }));
        console.log(task);
    }
   else{

    if(command.toLowerCase()=='delete'){
        name=arg[0]
        const data=JSON.parse(readFileSync(`./${name}.json`,'utf-8'))
        if(!data){
            console.log("there is no tasks")
            return;
        }
        console.log(data)
        const index= data.findIndex((item)=>item.id==arg[1]);
        if(index!=-1){
                data.splice(index,1)
        }

        writeFile(`${name}.json`,JSON.stringify(data,null,2),{flag:'w'},(err)=>{
            if(err){
                console.error(err)
                return
            }else{
                return
            }
        })
    }}
});