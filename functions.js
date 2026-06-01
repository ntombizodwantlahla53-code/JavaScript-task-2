let students = [
    {name:'Ntombizodwa Ntlahla' , mark: 49},
    {name:'Zusakhe Qina', mark: 95},
    {name: 'Nokwe Menyuka', mark: 75},
    {name: 'Asemahle Madlebe', mark: 63},
    {name: 'Lelona Mdilika', mark: 82},
]

function studentsResults (studentslist){
    for(let i =0; i < studentslist.length; i++){

        const student = studentslist[i]

        if(student.mark >=80){
            console.log(student.name + '-passed with Distinction')
        }
        else if(student.mark >=65){
            console.log(student.name + '-Merit pass')
        }
        else if(student.mark >=50){
            console.log(student.name + '-Pass')
        }
        else{
            console.log(student.name + '-Fail')
        }
    }
}

studentsResults(students)